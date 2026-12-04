# Contributing to GDG On Campus VTU Build Hour

Thank you for contributing! This repository powers the Build Hour community platform and the project submission workflow.

## Ways to Contribute

### 1. Submit a Build Hour Project (Participants)
The main way to contribute is by building a project and submitting it through a Pull Request.

See: [docs/submission-guide.md](docs/submission-guide.md)

### 2. Improve the Platform (Developers)
You can help improve the website, documentation, validation scripts, or developer experience.

### 3. Improve Learning Resources
Fix typos, add better explanations, or suggest high-quality learning resources.

## Project Submission Workflow

1. **Fork** this repository.
2. **Create a branch** for your submission:
   ```bash
   git checkout -b submission/build-hour-01-yourusername-projectname
   ```
3. **Add your project** under the correct session:
   ```
   submissions/<session-id>/<your-github-username>/<project-name>/
   ```
4. **Include required files**:
   - `README.md` (use the template in docs/project-guidelines.md)
   - Source code in `src/` and/or notebooks in `notebooks/`
   - `requirements.txt` (for Python projects)
   - Screenshots in `assets/` (optional but recommended)
5. **Commit and push** to your fork.
6. **Open a Pull Request** against `main` and fill in the PR template.
7. **Respond to review feedback** if organizers request changes.

## Project Folder Rules

- Place your project in the correct session folder.
- Use lowercase, kebab-case for folder names.
- Do not commit secrets (`.env`, API keys, tokens).
- Do not commit large binaries, datasets, or model weights above the configured limit.
- Do not commit virtual environments (`venv/`, `.venv/`, `node_modules/`).
- Document dataset sources and licenses.

## Local Development (Website)

### Prerequisites
- Node.js 18+ (Node 20 recommended)
- npm

### Setup
```bash
npm install
npm run dev
```
Open http://localhost:3000.

### Useful Commands
```bash
npm run dev      # Start dev server
npm run lint     # Run ESLint
npm run build    # Production build
npm run start    # Run production build locally
```

### Validation Script
```bash
python3 scripts/validate_submission.py
```
To validate only changed files in a PR context:
```bash
python3 scripts/validate_submission.py --changed-files-file changed_files.txt
```

## Pull Request Guidelines

- Keep PRs focused.
- For platform changes, describe what changed and why.
- For project submissions, fill out the full PR template.
- Make sure validation passes.
- Be respectful and responsive in review.

## Review Process

Organizers review submissions for:
- Correct folder structure
- Complete documentation
- Working/reproducible instructions
- Safety (no secrets, no malicious content)
- Originality and proper attribution
- Honest results

See: [docs/review-process.md](docs/review-process.md)

## Code of Conduct

By participating, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
