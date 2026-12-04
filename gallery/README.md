# Project Gallery

This folder contains the published gallery metadata used by the website.

## `projects.json`

`projects.json` is the source record for projects displayed on the Build Hour website.

### Rules
- Only **approved** projects should be added as `status: "approved"`.
- Sample/demo entries must be clearly marked as `status: "sample"`.
- Do not add projects from open/unreviewed pull requests.
- Do not fabricate participant names, results, or winners.

### Adding an approved project
After a submission PR is approved and merged:

1. Add a new entry to `projects.json`.
2. Use a unique `id` (e.g. `build-hour-01-jane-doe-spam-classifier`).
3. Set `repoPath` to the project folder in this repo.
4. Set `githubUrl` to the folder on GitHub.
5. Set `status` to `approved`.
6. Add a thumbnail under `public/images/projects/` if available (optional).
7. Keep `src/data/projects.json` in sync (the web app imports from `src/data/`).

### Fields
See the existing sample entry for the expected structure.
