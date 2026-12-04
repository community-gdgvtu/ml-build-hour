# GDG On Campus VTU — Build Hour Platform

A production-quality, open-source community platform for **GDG On Campus VTU Build Hour** sessions.

Participants can learn, build real projects, submit source code through GitHub Pull Requests, and get featured in a public community gallery. Organizers can manage sessions, review submissions, and publish approved projects.

> Inspired by the community submission philosophy of [Hack Club Sprig](https://github.com/hackclub/sprig).

## What this platform includes

- **Public website** (Next.js) with sessions, learning center, project gallery, and submission guide
- **Session architecture** for multiple Build Hour events (reusable, data-driven)
- **GitHub PR-based submission workflow** (no direct commits to main)
- **Automated submission validation** (Python script + GitHub Actions)
- **Project gallery** powered by approved metadata in `gallery/projects.json`
- **Organizer review workflow** using GitHub labels and PR reviews
- **Beginner-friendly learning center** for AI/ML/GenAI

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide icons
- **Data:** JSON files in the repository (sessions + approved gallery entries)
- **Validation:** Python (`scripts/validate_submission.py`)
- **CI:** GitHub Actions
- **Deployment:** Vercel (recommended)

## Local Development

### Prerequisites
- Node.js 18+ (Node 20 recommended)
- npm
- Python 3.10+ (for submission validation)

### Install & run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

### Available commands
```bash
npm run dev      # Start local dev server
npm run lint     # ESLint
npm run build    # Production build
npm run start    # Run production server
```

### Run submission validator
```bash
python3 scripts/validate_submission.py --all
```

## Project Structure

```text
.
├── src/                          # Next.js web app
│   ├── app/                      # App Router pages
│   │   ├── build-hours/          # Sessions list + [slug] detail
│   │   ├── projects/             # Gallery + [id] detail
│   │   ├── learn/                # Learning center
│   │   ├── submit/               # Submission guide
│   │   ├── hall-of-fame/         # Recognition
│   │   └── about/                # About
│   ├── components/               # UI components
│   ├── data/                     # App data (sessions/projects JSON)
│   └── lib/                      # Types and data access layer
├── sessions/                     # Session records (community-facing)
│   ├── index.json
│   └── build-hour-01/
│       ├── README.md
│       └── challenge.md
├── submissions/                  # Community submissions (via PR)
│   └── build-hour-01/
│       └── <github-username>/
│           └── <project-name>/
├── gallery/
│   ├── projects.json             # Approved/published gallery entries
│   └── README.md
├── docs/                         # Guides
├── scripts/
│   └── validate_submission.py    # Submission validator
├── .github/
│   ├── workflows/validate-submission.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── ISSUE_TEMPLATE/
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## How Participants Submit a Project

1. **Fork** this repository.
2. **Create a branch** for your submission.
3. **Add your project** under the correct session:
   ```text
   submissions/<session-id>/<your-github-username>/<your-project-name>/
   ```
4. **Include required files**:
   - `README.md` (required)
   - `src/` and/or `notebooks/`
   - `requirements.txt` for Python projects
   - `assets/` for screenshots (optional)
5. **Commit and push** to your fork.
6. **Open a Pull Request** to `main` and fill in the PR template.
7. **GitHub Actions validates** the submission structure and safety rules.
8. **Organizers review** and approve/request changes.
9. **Approved projects** are added to `gallery/projects.json` and appear on the website.

Full guide: [docs/submission-guide.md](docs/submission-guide.md)

## How Organizers Review & Approve

1. Review the PR using [docs/review-process.md](docs/review-process.md).
2. Confirm the validator passed and the checklist is complete.
3. Check documentation, attribution, safety, and honesty of results.
4. Request changes or approve.
5. Merge the approved PR.
6. Add/update the project entry in `gallery/projects.json` (and thumbnail if available).
7. Deploy (Vercel auto-deploys on merge if connected).

> The gallery only displays projects that are approved and published in `gallery/projects.json`. Open PRs are not treated as approved projects.

## Adding a New Build Hour Session

1. Add a session entry to `sessions/index.json` (and keep `src/data/sessions.json` in sync).
2. Create `sessions/<session-id>/README.md` (and optional `challenge.md`).
3. Create `submissions/<session-id>/` folder.
4. The website will automatically render the new session.

## GitHub Setup (Recommended)

1. Create the repository: `gdgocbelagavi/community-gdgvtu-build-hour` (or your chosen org/name).
2. Push this code to `main`.
3. Protect `main` branch:
   - require pull requests
   - require 1+ review
   - require status checks to pass (`Validate Submission`)
4. Create labels:
   - `submission`, `pending-review`, `changes-requested`, `approved`, `rejected`, `invalid`
5. Enable GitHub Actions.

## Deployment (Vercel)

1. Import the GitHub repository into Vercel.
2. Framework preset: **Next.js** (auto-detected).
3. Build command: `npm run build`
4. Output: default (Next.js)
5. Set environment variables if needed (none required for the base version).
6. Deploy.

After connecting Vercel to GitHub, merges to `main` will auto-deploy.

## Security & Safety Notes

- No secrets in the frontend.
- No direct commits to main.
- Validator blocks `.env`, keys, virtual envs, and large/binary model files.
- CI does **not** execute submitted notebooks or project code.
- Only approved entries are published in the gallery.

## Configuration / Credentials

The base platform runs with **no required credentials**.

Optional future env vars are documented in [.env.example](.env.example).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE)
