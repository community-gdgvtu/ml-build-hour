# Getting Started

Welcome to GDG On Campus VTU Build Hour! This guide helps you get started as a participant or contributor.

## For Participants

### 1. Pick a session
Browse sessions on the website or in the [`sessions/`](../sessions/) folder. Each session has a theme, resources, and a challenge.

### 2. Learn the basics
Visit the Learning Center on the website or read [machine-learning-guide.md](machine-learning-guide.md) for a starting point.

### 3. Build something
Create a small project. It can be:
- a Jupyter notebook exploring data
- a Python script that trains a model
- a small web app using an AI API
- a beginner project that demonstrates what you learned

### 4. Submit via Pull Request
Follow the [Submission Guide](submission-guide.md).

## For Platform Contributors

### Prerequisites
- Node.js 18+ (Node 20 recommended)
- npm
- Python 3 (for the submission validator)

### Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

### Project structure
- `src/` — Next.js website (App Router)
- `sessions/` — Session metadata and session-specific content
- `submissions/` — Community project submissions (via PR)
- `gallery/` — Published/approved project metadata for the gallery
- `docs/` — Guides and documentation
- `scripts/` — Validation and utility scripts
- `.github/` — PR templates and workflows

## Need help?
- Read the [FAQ](faq.md)
- Open a GitHub Issue
- Ask during a Build Hour session
