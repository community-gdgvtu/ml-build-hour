"""
Hello ML Basics (Sample Submission)
Trains a simple Logistic Regression classifier on the Iris dataset.

This is a sample project included to demonstrate the expected submission format.
"""

from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split


def main() -> None:
    # Load dataset
    iris = load_iris()
    X = iris.data
    y = iris.target

    # Split into train/test
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Train model
    model = LogisticRegression(max_iter=200)
    model.fit(X_train, y_train)

    # Evaluate
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)

    print("=== Hello ML Basics (Sample) ===")
    print(f"Dataset: Iris ({len(X)} samples, {X.shape[1]} features)")
    print(f"Train size: {len(X_train)} | Test size: {len(X_test)}")
    print(f"Model: LogisticRegression(max_iter=200)")
    print(f"Accuracy: {accuracy:.4f}")
    print("\nClassification report:")
    print(classification_report(y_test, predictions, target_names=iris.target_names))
    print("Note: This is a sample submission for the GDG Build Hour platform.")


if __name__ == "__main__":
    main()
