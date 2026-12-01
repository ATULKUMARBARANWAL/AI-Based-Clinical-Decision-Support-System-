
import pandas as pd
import joblib

from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

BASE_DIR = Path(__file__).resolve().parent.parent
SPLIT_DIR = BASE_DIR / "datasets" / "processed" / "splits"
MODEL_DIR = BASE_DIR / "models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)

# Load training, validation and test data
train_df = pd.read_csv(SPLIT_DIR / "train.csv")
val_df = pd.read_csv(SPLIT_DIR / "validation.csv")
test_df = pd.read_csv(SPLIT_DIR / "test.csv")

# Combine training and validation data
train_val_df = pd.concat([train_df, val_df], ignore_index=True)

X_train = train_val_df.drop(columns=["Outcome Variable"])
y_train = train_val_df["Outcome Variable"]

X_test = test_df.drop(columns=["Outcome Variable"])
y_test = test_df["Outcome Variable"]

# Create selected model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    max_depth=5
)

# Train on training + validation data
model.fit(X_train, y_train)

# Final evaluation on unseen test data
predictions = model.predict(X_test)

print("\n========== FINAL TEST RESULTS ==========")
print("Accuracy:", round(accuracy_score(y_test, predictions), 4))
print("Precision:", round(precision_score(y_test, predictions, zero_division=0), 4))
print("Recall:", round(recall_score(y_test, predictions, zero_division=0), 4))
print("F1 Score:", round(f1_score(y_test, predictions, zero_division=0), 4))

print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))

print("Confusion Matrix:")
print(confusion_matrix(y_test, predictions))

# Save trained model
model_path = MODEL_DIR / "random_forest_model.pkl"
joblib.dump(model, model_path)

print("\nModel saved at:", model_path)
print("FINAL MODEL EVALUATION COMPLETED!")
