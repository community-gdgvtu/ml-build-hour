# GDG On Campus VTU — ML Build Hour Platform

An open-source community platform for **GDG On Campus VTU Build Hour** — where students learn, build real projects, and submit them through **GitHub Pull Requests**.

> Built as a reusable, multi-session platform (not a one-time event page). Inspired by the community submission philosophy of [Hack Club Sprig](https://github.com/hackclub/sprig).

## Live Platform

- **Website:** https://ml-build-hour.vercel.app
- **Repository:** https://github.com/community-gdgvtu/ml-build-hour
- **Platform Guide (PDF):** [docs/Build-Hour-Platform-Guide.pdf](docs/Build-Hour-Platform-Guide.pdf)

## Overview

**ML Build Hour** is a hands-on community initiative by GDG On Campus VTU. Participants explore Machine Learning, AI, and software development, build real projects, and publish their work through a transparent review workflow.

This repository contains:
- the **web platform** (Next.js)
- **session** records and learning resources
- the **submission** workflow for community projects
- **validation** and review tooling
- a public **project gallery** (approved projects only)

## Key Features

- **Multi-session Build Hour system** — reusable session pages with objectives, resources, challenges, and submissions
- **Project gallery** — searchable/filterable gallery of approved community projects
- **GitHub PR submissions** — real fork → branch → PR workflow (no direct commits to `main`)
- **Automated validation** — GitHub Actions checks structure, docs, file safety, and size limits
- **Organizer review flow** — approve/request changes/reject using GitHub PR reviews and labels
- **Learning center** — beginner-friendly ML/AI/GenAI learning path
- **Honest by default** — no fabricated stats, no fake winners, no unreviewed projects shown as approved

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS |
| UI | Lucide icons, custom shadcn-style components |
| Data (v1) | Structured JSON files in the repository |
| Validation | Python (`scripts/validate_submission.py`) |
| CI | GitHub Actions |
| Deployment | Vercel (recommended) |

## Project Structure

```text
ml-build-hour/
├── src/                        # Next.js web app
│   ├── app/                    # Pages (home, build-hours, projects, learn, submit, etc.)
│   ├── components/             # UI components
│   ├── data/                   # App data (sessions/projects JSON)
│   └── lib/                    # Types + data access layer
├── sessions/                   # Session records (source of truth for sessions)
│   ├── index.json
│   └── build-hour-01/
├── submissions/                # Community submissions (via Pull Request)
│   └── build-hour-01/
│       └── <github-username>/
│           └── <project-name>/
├── gallery/                    # Approved/published gallery metadata
│   └── projects.json
├── docs/                       # Guides + platform PDF
├── scripts/                    # Validation scripts
└── .github/                    # PR template, issue templates, workflows
```

## Getting Started (Local Development)

### Prerequisites
- Node.js 18+ (Node 20 recommended)
- npm
- Python 3.10+ (for submission validation)

### Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Useful commands

```bash
npm run dev                 # Start development server
npm run lint                # Run ESLint
npm run typecheck           # TypeScript checks
npm test                    # Run tests (data + validator)
npm run build               # Production build
npm run validate:submissions # Validate submission folders
```

## How Project Submissions Work

Submissions are made through **GitHub Pull Requests** (not direct pushes to `main`).

### Participant workflow

1. **Fork** this repository.
2. **Create a branch**:
   ```bash
   git checkout -b submission/build-hour-01-<your-github>-<project-name>
   ```
3. **Add your project** in the correct folder:
   ```text
   submissions/build-hour-01/<your-github-username>/<your-project-name>/
   ├── README.md
   ├── requirements.txt        # if using Python
   ├── src/
   ├── notebooks/              # optional
   └── assets/                 # optional
   ```
4. **Fill in your README** (project details, setup, results, dataset license/source, learning outcomes).
5. **Commit & push** your branch.
6. **Open a Pull Request** and complete the PR template.
7. **Automated validation** runs on the PR.
8. **Organizer review**: approved / changes requested / rejected.
9. **Published**: approved projects are added to `gallery/projects.json` and appear on the website.

📄 Full guide: [docs/submission-guide.md](docs/submission-guide.md)  
📄 Project template/rules: [docs/project-guidelines.md](docs/project-guidelines.md)

## How Organizers Review & Publish

1. Confirm the PR passes the **Validate Submission** workflow.
2. Review using [docs/review-process.md](docs/review-process.md).
3. Check documentation, safety, attribution, and honest results.
4. Label and review the PR (`approved`, `changes-requested`, etc.).
5. Merge approved PRs.
6. Add the approved entry to `gallery/projects.json` (and keep `src/data/projects.json` in sync).
7. Deploy (Vercel auto-deploy on merge if connected).

> Only projects marked/published as approved in `gallery/projects.json` appear as approved in the gallery.

## Validation & Safety

The validator (`scripts/validate_submission.py`) checks:
- correct session/user/project folder structure
- required `README.md` and key metadata
- forbidden files (e.g. `.env`, keys, virtual envs, `node_modules`)
- blocked large/binary model artifacts
- file size limits
- basic secret-pattern scanning

Safety rules:
- No secrets/API keys committed
- No direct commits to `main`
- CI does **not** execute submitted code/notebooks
- No fabricated results or fake project records

## Adding a New Build Hour Session

1. Add the session in `sessions/index.json` (and keep `src/data/sessions.json` in sync).
2. Create `sessions/<session-id>/README.md` (and optional `challenge.md`).
3. Create `submissions/<session-id>/`.
4. The website will render the new session automatically.

## Deployment (Vercel)

1. Import this repository into Vercel.
2. Framework: **Next.js** (auto-detected).
3. Build command: `npm run build`.
4. No environment variables are required for the base version.
5. Connect GitHub for automatic deploys on merge to `main`.

## Documentation

- [Platform Guide (PDF)](docs/Build-Hour-Platform-Guide.pdf)
- [Getting Started](docs/getting-started.md)
- [Submission Guide](docs/submission-guide.md)
- [Project Guidelines](docs/project-guidelines.md)
- [Review Process](docs/review-process.md)
- [FAQ](docs/faq.md)
- [ML Guide](docs/machine-learning-guide.md)

## Community

- **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **Code of Conduct:** [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- **License:** [MIT](LICENSE)

## Maintainers / Organizers

For the official GDG On Campus VTU Build Hour team:
- protect `main` (PR + review + required checks)
- use issue/PR labels for submission review
- publish only verified session details and approved projects

---

Made for the **GDG On Campus VTU** community. Open source and community-driven.
