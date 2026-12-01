
import pandas as pd
from pathlib import Path
from sklearn.model_selection import train_test_split

# Project directories
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "datasets" / "processed" / "clinical_dataset_encoded.csv"
OUTPUT_DIR = BASE_DIR / "datasets" / "processed" / "splits"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Load dataset
df = pd.read_csv(DATA_PATH)

# Separate input features and target
X = df.drop(columns=["Outcome Variable", "Disease"])
y = df["Outcome Variable"]

# First split: 70% training, 30% temporary
X_train, X_temp, y_train, y_temp = train_test_split(
    X,
    y,
    test_size=0.30,
    random_state=42,
    stratify=y
)

# Second split: 15% validation, 15% testing
X_val, X_test, y_val, y_test = train_test_split(
    X_temp,
    y_temp,
    test_size=0.50,
    random_state=42,
    stratify=y_temp
)

# Save each split with its target
train_data = X_train.copy()
train_data["Outcome Variable"] = y_train

val_data = X_val.copy()
val_data["Outcome Variable"] = y_val

test_data = X_test.copy()
test_data["Outcome Variable"] = y_test

train_data.to_csv(OUTPUT_DIR / "train.csv", index=False)
val_data.to_csv(OUTPUT_DIR / "validation.csv", index=False)
test_data.to_csv(OUTPUT_DIR / "test.csv", index=False)

# Display results
print("\n========== DATA SPLIT RESULTS ==========")
print("Training records:", len(train_data))
print("Validation records:", len(val_data))
print("Testing records:", len(test_data))

print("\nTraining distribution:")
print(y_train.value_counts())

print("\nValidation distribution:")
print(y_val.value_counts())

print("\nTesting distribution:")
print(y_test.value_counts())

print("\nFiles saved in:", OUTPUT_DIR)
print("\nDATA SPLITTING COMPLETED!")
