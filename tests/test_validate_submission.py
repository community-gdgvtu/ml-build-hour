import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SCRIPT = REPO / "scripts" / "validate_submission.py"


class TestValidateSubmission(unittest.TestCase):
    def run_validator(self, cwd: Path, args=None):
        cmd = [sys.executable, str(SCRIPT)] + (args or ["--all"])
        return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)

    def test_sample_submission_passes(self):
        res = self.run_validator(REPO, ["--all"])
        self.assertEqual(res.returncode, 0, msg=res.stdout + "\n" + res.stderr)
        self.assertIn("Validation passed", res.stdout)

    def test_missing_readme_fails(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            # minimal structure
            (root / "scripts").mkdir()
            (root / "sessions").mkdir()
            (root / "submissions" / "build-hour-01" / "test-user" / "test-project" / "src").mkdir(parents=True)
            # copy script and sessions index
            (root / "scripts" / "validate_submission.py").write_text(SCRIPT.read_text())
            (root / "sessions" / "index.json").write_text((REPO / "sessions" / "index.json").read_text())
            # add a python file but no readme and no requirements
            (root / "submissions" / "build-hour-01" / "test-user" / "test-project" / "src" / "main.py").write_text("print('hi')\n")

            res = subprocess.run([sys.executable, str(root / "scripts" / "validate_submission.py"), "--all"], cwd=root, capture_output=True, text=True)
            self.assertNotEqual(res.returncode, 0)
            self.assertIn("missing required README.md", res.stdout)

    def test_env_file_fails(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "scripts").mkdir()
            (root / "sessions").mkdir()
            proj = root / "submissions" / "build-hour-01" / "test-user" / "test-project"
            proj.mkdir(parents=True)
            (root / "scripts" / "validate_submission.py").write_text(SCRIPT.read_text())
            (root / "sessions" / "index.json").write_text((REPO / "sessions" / "index.json").read_text())
            (proj / "README.md").write_text((REPO / "submissions" / "build-hour-01" / "sample-student" / "hello-ml-basics" / "README.md").read_text().replace("sample-student", "test-user").replace("hello-ml-basics", "test-project"))
            (proj / ".env").write_text("SECRET=123\n")
            res = subprocess.run([sys.executable, str(root / "scripts" / "validate_submission.py"), "--all"], cwd=root, capture_output=True, text=True)
            self.assertNotEqual(res.returncode, 0)
            self.assertIn("forbidden file", res.stdout.lower())


if __name__ == "__main__":
    unittest.main()
