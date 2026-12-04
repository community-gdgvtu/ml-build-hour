# Hello ML Basics (Sample Submission)

> **This is a sample project included to demonstrate the required submission format. It is not a real participant submission.**

## Project Name
Hello ML Basics (Sample)

## Participant
- **Name:** Sample Student
- **GitHub:** @gdgocbelagavi-sample
- **Team members:** None

## Build Hour Session
- **Session:** Build Hour 01 — Introduction to Machine Learning
- **Session ID:** `build-hour-01`

## Category
Machine Learning

## Project Description
A tiny example that trains a classifier on the classic Iris dataset using scikit-learn. The goal is to show the expected project structure, documentation, and a simple, reproducible ML workflow.

## Problem Statement
How can we classify iris flowers into species based on sepal/petal measurements?

## Technologies Used
- Python 3.10+
- scikit-learn
- pandas

## Dataset
- **Name:** Iris dataset (bundled with scikit-learn)
- **Source:** https://scikit-learn.org/stable/datasets/toy_dataset.html#iris-plants-dataset
- **License/Terms:** Publicly available for educational use via scikit-learn; see scikit-learn dataset documentation.

## Model / Implementation Details
- Model: `LogisticRegression` (scikit-learn)
- Train/test split: 80/20 with `random_state=42`
- Evaluation: accuracy score on the held-out test set

## Installation
```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## How to Run
```bash
python src/train.py
```

## Results
The script prints the test accuracy. Actual accuracy may vary slightly by environment. Run the script locally to reproduce the result.

> No fabricated metrics are claimed here. Run the code to see the output on your machine.

## Screenshots / Demo
- No screenshots included for this sample.
- Demo URL: N/A

## Learning Outcomes
- How to load a dataset
- How to split data into train and test sets
- How to train and evaluate a simple classifier
- How to document an ML project for others to reproduce

## License / Notes
This sample is provided for documentation purposes within the GDG on Campus VTU Build Hour repository.
