# Review Process

This document explains how organizers review Build Hour project submissions.

## Where Reviews Happen

Reviews happen on GitHub Pull Requests. GitHub is the source of truth for submission status.

## Labels

Use these labels on submission PRs:

| Label | Meaning |
|---|---|
| `submission` | This PR is a project submission |
| `pending-review` | Awaiting organizer review |
| `changes-requested` | Organizer requested updates |
| `approved` | Submission approved for publishing |
| `rejected` | Submission not accepted (see comment for reason) |
| `invalid` | Missing requirements or violates rules |

## Review Checklist

Organizers should verify:

### Structure
- [ ] Project is in the correct `submissions/<session-id>/<github-username>/<project-name>/` folder
- [ ] `README.md` exists and is complete
- [ ] Files are organized (src/notebooks/assets)

### Documentation
- [ ] Project name, participant, session ID are clear
- [ ] Problem statement is described
- [ ] Setup/run instructions are present
- [ ] Dataset source and license/terms are included (or "no dataset" stated)
- [ ] Results are honest and not fabricated
- [ ] Learning outcomes included

### Safety & Policy
- [ ] No secrets, API keys, or `.env` files
- [ ] No large binaries/model weights/datasets beyond limits
- [ ] No malicious or suspicious code
- [ ] No plagiarism / proper attribution provided
- [ ] Dataset/model usage respects licenses

### Quality (lightweight)
- [ ] The project actually matches the description
- [ ] It is reasonable for the stated level
- [ ] It adds learning value to the community

## Review Actions

### Approve
1. Confirm the checklist passes.
2. Leave a supportive review comment.
3. Add `approved` label.
4. Merge the PR.
5. Add an entry to `gallery/projects.json` (and thumbnail if available) so it appears on the website.
6. Optionally feature the project.

### Request Changes
1. Leave clear, actionable feedback.
2. Add `changes-requested` label.
3. Wait for participant to update the PR.

### Reject
1. Leave a respectful explanation.
2. Add `rejected` label.
3. Close the PR (or leave open if resubmission is expected).

## Publishing to the Gallery

Only approved projects should be added to `gallery/projects.json`.

A gallery entry should include:
- unique `id`
- title, description
- participant name + GitHub username
- session ID and title
- category and technologies
- `status: "approved"`
- `repoPath` and `githubUrl`
- thumbnail path (or a default)
- real demo URL only if provided

## Important

- Never approve your own submission without a second review (when possible).
- Never expose secrets while reviewing.
- Do not execute untrusted code or notebooks as part of review.
- If a submission contains a secret, ask the contributor to rotate it immediately and remove it from history if needed.
