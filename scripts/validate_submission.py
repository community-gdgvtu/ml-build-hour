#!/usr/bin/env python3
"""
Validate Build Hour project submissions.

Usage:
  python3 scripts/validate_submission.py
  python3 scripts/validate_submission.py --changed-files-file changed_files.txt
  python3 scripts/validate_submission.py --all

Checks:
- submission folder structure: submissions/<session-id>/<github-username>/<project-name>/
- session exists (sessions/index.json or sessions/<session-id>/)
- required README.md with key metadata
- no secrets / .env files
- no virtual envs / node_modules / cache dirs
- file size limits
- blocked binary/model weight extensions
- basic secret pattern scan in text files
- python projects should include requirements.txt
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SUBMISSIONS_DIR = REPO_ROOT / "submissions"
SESSIONS_INDEX = REPO_ROOT / "sessions" / "index.json"

MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB
MAX_NOTEBOOK_SIZE_BYTES = 5 * 1024 * 1024

# Directories that should never be committed inside a submission
FORBIDDEN_DIR_NAMES = {
    ".venv",
    "venv",
    "env",
    "__pycache__",
    ".ipynb_checkpoints",
    "node_modules",
    ".git",
    ".next",
    "dist",
    "build",
}

# File names that should never be committed
FORBIDDEN_FILE_NAMES = {
    ".env",
    ".env.local",
    ".env.development",
    ".env.production",
    ".env.test",
    ".DS_Store",
    "Thumbs.db",
}

# Extensions that are usually secrets/keys/certs
FORBIDDEN_EXTENSIONS = {
    ".pem",
    ".key",
    ".p12",
    ".pfx",
    ".crt",
    ".der",
    ".jks",
    ".keystore",
}

# Model weights / large binary artifacts (should be linked, not committed)
BLOCKED_MODEL_EXTENSIONS = {
    ".pt",
    ".pth",
    ".h5",
    ".hdf5",
    ".onnx",
    ".ckpt",
    ".safetensors",
    ".joblib",
    ".pickle",
    ".pkl",
    ".pb",
    ".tflite",
    ".gguf",
    ".bin",  # common for model weights; allow only if very small? we'll block
}

# Allowed extensions (common source/docs/assets). Anything else is flagged.
ALLOWED_EXTENSIONS = {
    ".md",
    ".txt",
    ".py",
    ".ipynb",
    ".js",
    ".ts",
    ".tsx",
    ".jsx",
    ".json",
    ".csv",
    ".tsv",
    ".yml",
    ".yaml",
    ".toml",
    ".ini",
    ".cfg",
    ".html",
    ".css",
    ".svg",
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".pdf",
    ".gitkeep",
    ".sh",
    ".bat",
    ".ps1",
    ".dockerfile",
    "",
}

# Also allow Dockerfile (no extension) by name
ALLOWED_FILE_NAMES = {"Dockerfile", "Makefile", "LICENSE", ".gitkeep", "requirements.txt", "pyproject.toml"}

# Secret patterns (basic). These are intentionally conservative.
SECRET_PATTERNS = [
    (re.compile(r"AKIA[0-9A-Z]{16}"), "Potential AWS access key"),
    (re.compile(r"AIza[0-9A-Za-z\-_]{35}"), "Potential Google API key"),
    (re.compile(r"ghp_[A-Za-z0-9]{36}"), "Potential GitHub personal access token"),
    (re.compile(r"github_pat_[A-Za-z0-9_]{20,}"), "Potential GitHub fine-grained token"),
    (re.compile(r"xox[baprs]-[A-Za-z0-9-]{10,}"), "Potential Slack token"),
    (re.compile(r"sk-[A-Za-z0-9]{20,}"), "Potential secret API key (sk-...)"),
    (re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |)PRIVATE KEY-----"), "Private key material"),
    (re.compile(r"(?i)(api[_-]?key|secret|password|token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"), "Potential hardcoded secret assignment"),
]

REQUIRED_README_FIELDS = [
    "project name",
    "participant",
    "session",
    "category",
    "description",
    "problem",
    "technologies",
    "dataset",
    "how to run",
    "results",
    "learning",
]

TEXT_EXTENSIONS = {
    ".md", ".txt", ".py", ".js", ".ts", ".tsx", ".jsx", ".json", ".csv", ".tsv",
    ".yml", ".yaml", ".toml", ".ini", ".cfg", ".html", ".css", ".svg", ".sh", ".bat", ".ps1",
    ".gitignore", ".env.example", "",
}


def load_valid_session_ids() -> set[str]:
    ids: set[str] = set()
    # From sessions/index.json
    if SESSIONS_INDEX.exists():
        try:
            data = json.loads(SESSIONS_INDEX.read_text(encoding="utf-8"))
            for s in data.get("sessions", []):
                sid = s.get("id")
                if isinstance(sid, str):
                    ids.add(sid)
        except Exception:
            pass
    # From sessions directories
    sessions_dir = REPO_ROOT / "sessions"
    if sessions_dir.exists():
        for p in sessions_dir.iterdir():
            if p.is_dir() and p.name.startswith("build-hour-"):
                ids.add(p.name)
    return ids


def is_text_file(path: Path) -> bool:
    if path.name in ALLOWED_FILE_NAMES:
        return True
    return path.suffix.lower() in TEXT_EXTENSIONS


def find_submission_dirs_from_changed_files(changed_files: list[str]) -> set[Path]:
    """Map changed files to submission project dirs (submissions/<session>/<user>/<project>)."""
    dirs: set[Path] = set()
    for raw in changed_files:
        raw = raw.strip().replace("\\", "/")
        if not raw or not raw.startswith("submissions/"):
            continue
        parts = Path(raw).parts
        # parts: ('submissions', '<session>', '<user>', '<project>', ...)
        if len(parts) >= 5:
            project_dir = REPO_ROOT / Path(*parts[:4])
            dirs.add(project_dir)
        elif len(parts) == 4:
            # A file directly inside user folder or project folder - treat the 4th as project if it's a dir
            candidate = REPO_ROOT / Path(*parts[:4])
            if candidate.is_dir():
                dirs.add(candidate)
            else:
                # could be a stray file; map to user dir's parent context by flagging later
                dirs.add(candidate)
    return dirs


def discover_all_submission_dirs() -> list[Path]:
    if not SUBMISSIONS_DIR.exists():
        return []
    dirs: list[Path] = []
    for session_dir in sorted(SUBMISSIONS_DIR.iterdir()):
        if not session_dir.is_dir():
            continue
        for user_dir in sorted(session_dir.iterdir()):
            if not user_dir.is_dir():
                continue
            for project_dir in sorted(user_dir.iterdir()):
                if project_dir.is_dir():
                    dirs.append(project_dir)
    return dirs


def rel(path: Path) -> str:
    try:
        return str(path.relative_to(REPO_ROOT))
    except Exception:
        return str(path)


def validate_project_dir(project_dir: Path, valid_sessions: set[str]) -> list[str]:
    errors: list[str] = []
    warnings: list[str] = []

    if not project_dir.exists():
        return [f"{rel(project_dir)}: submission folder does not exist."]

    # Structure check: submissions/<session>/<user>/<project>
    try:
        rel_parts = project_dir.relative_to(SUBMISSIONS_DIR).parts
    except Exception:
        return [f"{rel(project_dir)}: not under submissions/."]

    if len(rel_parts) != 3:
        return [
            f"{rel(project_dir)}: invalid submission path. Expected submissions/<session-id>/<github-username>/<project-name>/"
        ]

    session_id, github_username, project_name = rel_parts

    # Session validation
    if not re.fullmatch(r"build-hour-\d{2,}", session_id):
        errors.append(f"{rel(project_dir)}: session folder '{session_id}' must match 'build-hour-XX'.")
    if valid_sessions and session_id not in valid_sessions:
        errors.append(
            f"{rel(project_dir)}: unknown session '{session_id}'. Known sessions: {', '.join(sorted(valid_sessions)) or '(none)'}"
        )

    # Username/project name validation
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,38}", github_username):
        errors.append(
            f"{rel(project_dir)}: GitHub username folder '{github_username}' should be lowercase kebab-case/alphanumeric (e.g. 'jane-doe')."
        )
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,80}", project_name):
        errors.append(
            f"{rel(project_dir)}: project folder '{project_name}' should be lowercase kebab-case (e.g. 'spam-classifier')."
        )

    # README required
    readme = project_dir / "README.md"
    if not readme.exists():
        errors.append(f"{rel(project_dir)}: missing required README.md.")
    else:
        try:
            readme_text = readme.read_text(encoding="utf-8", errors="ignore").lower()
        except Exception as e:
            errors.append(f"{rel(readme)}: could not read README ({e}).")
            readme_text = ""

        missing = [field for field in REQUIRED_README_FIELDS if field not in readme_text]
        if missing:
            errors.append(
                f"{rel(readme)}: README is missing required information/sections: {', '.join(missing)}. "
                "See docs/project-guidelines.md for the template."
            )

        # Session ID mentioned
        if session_id.lower() not in readme_text:
            errors.append(f"{rel(readme)}: README should mention the session ID '{session_id}'.")

    # Walk files
    has_python = False
    has_requirements = False
    file_count = 0

    for root, dirs, files in os.walk(project_dir):
        root_path = Path(root)
        # Filter forbidden dirs in-place so os.walk doesn't descend
        bad_dirs = [d for d in dirs if d in FORBIDDEN_DIR_NAMES or d.startswith(".venv")]
        for d in bad_dirs:
            errors.append(f"{rel(root_path / d)}: forbidden directory '{d}' committed in submission.")
        dirs[:] = [d for d in dirs if d not in bad_dirs and not d.startswith(".venv")]

        for name in files:
            file_count += 1
            path = root_path / name
            rel_path = rel(path)
            lower_name = name.lower()
            suffix = path.suffix.lower()

            # Forbidden file names
            if name in FORBIDDEN_FILE_NAMES or lower_name.startswith(".env"):
                errors.append(f"{rel_path}: forbidden file '{name}' (possible secret/env file).")
                continue

            # Forbidden secret/cert extensions
            if suffix in FORBIDDEN_EXTENSIONS:
                errors.append(f"{rel_path}: forbidden file type '{suffix}' (possible secret/key material).")
                continue

            # Blocked model/large binary extensions
            if suffix in BLOCKED_MODEL_EXTENSIONS:
                errors.append(
                    f"{rel_path}: blocked binary/model file type '{suffix}'. "
                    "Do not commit model weights or large binaries; link to them in your README instead."
                )
                continue

            # Allowed extensions / names
            if name not in ALLOWED_FILE_NAMES and suffix not in ALLOWED_EXTENSIONS:
                errors.append(
                    f"{rel_path}: file type '{suffix or '(no extension)'}' is not allowed. "
                    "Use common source/doc/image formats or ask organizers."
                )

            # File size
            try:
                size = path.stat().st_size
            except Exception as e:
                errors.append(f"{rel_path}: could not stat file ({e}).")
                continue

            if size > MAX_FILE_SIZE_BYTES:
                errors.append(
                    f"{rel_path}: file is {size / (1024*1024):.2f} MB (limit {MAX_FILE_SIZE_BYTES / (1024*1024):.0f} MB). "
                    "Remove large files and link to external storage instead."
                )

            # Track python/requirements
            if suffix in {".py", ".ipynb"}:
                has_python = True
            if name == "requirements.txt" or name == "pyproject.toml":
                has_requirements = True

            # Secret scan for text-like files
            if is_text_file(path) and size <= 1 * 1024 * 1024:
                try:
                    text = path.read_text(encoding="utf-8", errors="ignore")
                except Exception:
                    continue
                for pattern, label in SECRET_PATTERNS:
                    m = pattern.search(text)
                    if m:
                        # Avoid flagging common false positives in docs by showing a short snippet context
                        snippet = m.group(0)
                        if len(snippet) > 60:
                            snippet = snippet[:57] + "..."
                        errors.append(f"{rel_path}: {label} detected (match: '{snippet}'). Remove secrets before submitting.")
                        break

    if file_count == 0:
        errors.append(f"{rel(project_dir)}: project folder is empty.")

    if has_python and not has_requirements:
        errors.append(
            f"{rel(project_dir)}: Python project detected (.py/.ipynb) but no requirements.txt or pyproject.toml found."
        )

    # Basic structure recommendation (warning-like but helpful; keep as error only for README)
    if not (project_dir / "src").exists() and not (project_dir / "notebooks").exists():
        # Not a hard error; many simple projects may just have files at root. But encourage structure.
        # We'll keep it as a soft warning printed separately.
        warnings.append(
            f"{rel(project_dir)}: consider organizing code in src/ and notebooks/ folders (see docs/project-guidelines.md)."
        )

    # Print warnings but don't fail on them
    for w in warnings:
        print(f"WARNING: {w}")

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Build Hour submissions.")
    parser.add_argument("--changed-files-file", help="Path to a newline-delimited file of changed files.")
    parser.add_argument("--all", action="store_true", help="Validate all submission project folders.")
    args = parser.parse_args()

    valid_sessions = load_valid_session_ids()

    project_dirs: list[Path] = []
    if args.changed_files_file:
        changed_path = Path(args.changed_files_file)
        if not changed_path.exists():
            print(f"ERROR: changed files list not found: {changed_path}")
            return 2
        changed_files = changed_path.read_text(encoding="utf-8", errors="ignore").splitlines()
        project_dirs = sorted(find_submission_dirs_from_changed_files(changed_files))
        if not project_dirs:
            print("No submission project folders detected in changed files. Nothing to validate.")
            return 0
        print(f"Validating {len(project_dirs)} changed submission project folder(s):")
    else:
        project_dirs = discover_all_submission_dirs()
        if not project_dirs:
            print("No submission project folders found. Nothing to validate.")
            return 0
        print(f"Validating {len(project_dirs)} submission project folder(s):")

    all_errors: list[str] = []
    for project_dir in project_dirs:
        print(f"- {rel(project_dir)}")
        errs = validate_project_dir(project_dir, valid_sessions)
        all_errors.extend(errs)

    if all_errors:
        print("\nValidation failed:\n")
        for err in all_errors:
            print(f"ERROR: {err}")
        print(f"\n{len(all_errors)} error(s) found.")
        return 1

    print("\nValidation passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
