# Submission Guide

This guide explains how to submit your Build Hour project to the official repository.

## Overview

Submissions are made through **GitHub Pull Requests**. This keeps the process transparent, teaches real-world collaboration, and ensures every published project is reviewed.

## Step 1 — Fork the repository

1. Open the official repository: https://github.com/gdgocbelagavi/community-gdgvtu-build-hour
2. Click **Fork** (top-right).
3. Clone your fork:
   ```bash
   git clone https://github.com/<your-username>/community-gdgvtu-build-hour.git
   cd community-gdgvtu-build-hour
   ```

## Step 2 — Create a branch

```bash
git checkout -b submission/build-hour-01-<your-github>-<project-name>
```

Example:
```bash
git checkout -b submission/build-hour-01-jane-doe-spam-classifier
```

## Step 3 — Create your project folder

Place your project under the correct session:

```
submissions/<session-id>/<your-github-username>/<project-name>/
```

Example:
```
submissions/build-hour-01/jane-doe/spam-classifier/
├── README.md
├── requirements.txt
├── src/
│   └── train.py
├── notebooks/
│   └── exploration.ipynb
└── assets/
    └── screenshot.png
```

### Naming rules
- Use lowercase folder names.
- Use hyphens for multi-word names (`spam-classifier`, not `Spam Classifier`).
- Your GitHub username folder should match your GitHub handle (lowercase).

## Step 4 — Add your project content

Your project must include a `README.md`. See [project-guidelines.md](project-guidelines.md) for the required template.

Recommended:
- `src/` for source code
- `notebooks/` for Jupyter notebooks
- `assets/` for screenshots/images
- `requirements.txt` for Python dependencies

## Step 5 — Commit and push

```bash
git add .
git commit -m "Add build-hour-01 submission: spam-classifier"
git push origin submission/build-hour-01-jane-doe-spam-classifier
```

## Step 6 — Open a Pull Request

1. Go to your fork on GitHub.
2. Click **Compare & pull request**.
3. Make sure the base repository is the official GDG repo and the base branch is `main`.
4. Fill out the PR template completely.
5. Submit the PR.

## Step 7 — Automated validation

GitHub Actions will run the submission validator. It checks:
- correct folder structure
- required README
- basic metadata in README
- no secrets or forbidden files
- file size limits

If validation fails, read the error message, fix the issue, and push again.

## Step 8 — Organizer review

Organizers will review your submission. They may:
- **Approve** — your project is accepted and published
- **Request changes** — fix the issues and update your PR
- **Reject** — the submission doesn't meet the guidelines (with feedback)

## After approval

Once approved and merged, organizers add your project to `gallery/projects.json` so it appears on the website.

## Common mistakes

- Wrong session folder
- Missing README.md
- Committing `.env` files or API keys
- Committing large datasets or model weights
- No instructions for how to run the project
- Fabricated results

## Need help?

See the [FAQ](faq.md) or open an issue.
