
import pandas as pd
from pathlib import Path

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix
)

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
SPLIT_DIR = BASE_DIR / "datasets" / "processed" / "splits"

# Load datasets
train_df = pd.read_csv(SPLIT_DIR / "train.csv")
val_df = pd.read_csv(SPLIT_DIR / "validation.csv")

# Separate features and target
X_train = train_df.drop(columns=["Outcome Variable"])
y_train = train_df["Outcome Variable"]

X_val = val_df.drop(columns=["Outcome Variable"])
y_val = val_df["Outcome Variable"]

# Define models
models = {
    "Logistic Regression": Pipeline([
        ("scaler", StandardScaler()),
        ("model", LogisticRegression(random_state=42))
    ]),

    "Random Forest": RandomForestClassifier(
        n_estimators=100,
        random_state=42,
        max_depth=5
    )
}

results = []

# Train and evaluate models
for name, model in models.items():

    print(f"\n========== {name} ==========")

    # Train
    model.fit(X_train, y_train)

    # Validate
    predictions = model.predict(X_val)

    # Metrics
    accuracy = accuracy_score(y_val, predictions)
    precision = precision_score(y_val, predictions, zero_division=0)
    recall = recall_score(y_val, predictions, zero_division=0)
    f1 = f1_score(y_val, predictions, zero_division=0)

    print("Accuracy:", round(accuracy, 4))
    print("Precision:", round(precision, 4))
    print("Recall:", round(recall, 4))
    print("F1 Score:", round(f1, 4))

    print("\nClassification Report:")
    print(classification_report(y_val, predictions, zero_division=0))

    print("Confusion Matrix:")
    print(confusion_matrix(y_val, predictions))

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1
    })

# Compare models
results_df = pd.DataFrame(results)

print("\n========== MODEL COMPARISON ==========")
print(results_df.to_string(index=False))

# Save comparison
results_df.to_csv(
    BASE_DIR / "models" / "model_comparison.csv",
    index=False
)

print("\nModel comparison saved successfully!")
print("MODEL TRAINING COMPLETED!")
