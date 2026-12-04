# Project Guidelines

These guidelines help keep submissions consistent, safe, and useful for the community.

## Required Folder Structure

```
submissions/<session-id>/<github-username>/<project-name>/
├── README.md              # Required
├── src/                   # Source code (recommended)
├── notebooks/             # Jupyter notebooks (optional)
├── assets/                # Screenshots/images (optional)
└── requirements.txt       # Python deps (required for Python projects)
```

## Required README

Your `README.md` must include these sections (use this template):

```md
# Project Name

## Project Name
<Your project name>

## Participant
- **Name:** <Your full name>
- **GitHub:** @<your-github-username>
- **Team members:** <Names or "None">

## Build Hour Session
- **Session:** <Session title>
- **Session ID:** `<session-id>` (e.g., build-hour-01)

## Category
<Machine Learning / Deep Learning / Generative AI / Computer Vision / NLP / AI Agents / Web Development / Other>

## Project Description
<What does your project do?>

## Problem Statement
<What problem are you trying to solve?>

## Technologies Used
- ...

## Dataset
- **Name:**
- **Source:** <URL>
- **License/Terms:** <License or usage terms>

(If no dataset was used, write "No external dataset used.")

## Model / Implementation Details
<What model/approach did you use? What did you build yourself?>

## Installation
```bash
# steps
```

## How to Run
```bash
# steps
```

## Results
<What happened? Include honest metrics/output. Do not fabricate results.>

## Screenshots / Demo
- <screenshot path or link>
- Demo URL: <if any>

## Learning Outcomes
- What did you learn?

## License / Notes
<Any notes about licenses, attribution, or limitations>
```

## Allowed Project Types

- Beginner notebooks and scripts
- ML/DL model training projects
- Data analysis and visualization projects
- Generative AI apps using APIs (explain what you used and what you built)
- Web apps with AI features
- Projects using existing pre-trained models (with attribution)

## Quality Standards

- **Honest:** Do not fabricate metrics, results, or claims.
- **Reproducible:** Include clear setup and run instructions.
- **Documented:** Explain what you did and why.
- **Attributed:** Credit datasets, models, libraries, and tutorials you used.
- **Safe:** No secrets, no malicious code.

## File & Size Rules

- Max single file size: **5 MB** (enforced by validator)
- Do not commit:
  - `.env` files or secrets
  - API keys/tokens
  - virtual environments (`venv/`, `.venv/`, `node_modules/`)
  - large datasets or model weights (`.pt`, `.pth`, `.h5`, `.onnx`, `.pkl` large binaries) — link to them instead
  - OS junk files (`.DS_Store`, `Thumbs.db`)

## Dataset & Model Licensing

- Only use datasets and models you have the right to use.
- Include the source and license/terms in your README.
- If you cannot redistribute a dataset, provide a download link and instructions.

## Original Work & Attribution

- Your submission should be your own work.
- Using tutorials is fine for learning, but you must:
  - disclose the tutorial/resource
  - explain what you changed or learned
  - not present copied work as entirely original

## Safety

- Never include real credentials.
- Never include malicious scripts.
- Organizers may reject submissions that pose security or policy risks.
