
import pandas as pd
from pathlib import Path

# ==========================================
# STEP 1: LOAD ENCODED DATASET
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent

INPUT_PATH = (
    BASE_DIR / "datasets" / "processed"
    / "clinical_dataset_encoded.csv"
)

df = pd.read_csv(INPUT_PATH)


# ==========================================
# STEP 2: SELECT INPUT FEATURES
# ==========================================

features = [
    "Fever",
    "Cough",
    "Fatigue",
    "Difficulty Breathing",
    "Age",
    "Gender",
    "Blood Pressure",
    "Cholesterol Level"
]

X = df[features]

# Target variable
y = df["Outcome Variable"]


# ==========================================
# STEP 3: DISPLAY FEATURE INFORMATION
# ==========================================

print("\n========== INPUT FEATURES ==========")

print(X.head())

print("\n========== TARGET VARIABLE ==========")

print(y.head())


# ==========================================
# STEP 4: FEATURE AND TARGET SHAPE
# ==========================================

print("\n========== DATA SHAPE ==========")

print("X Shape:", X.shape)
print("Y Shape:", y.shape)


# ==========================================
# STEP 5: CHECK TARGET DISTRIBUTION
# ==========================================

print("\n========== TARGET DISTRIBUTION ==========")

print(y.value_counts())

print("\nTarget Percentages:")

print(y.value_counts(normalize=True) * 100)


# ==========================================
# STEP 6: CHECK FEATURE CORRELATION
# ==========================================

print("\n========== FEATURE CORRELATION ==========")

correlation = X.corr()

print(correlation.round(2))


# ==========================================
# STEP 7: SAVE FEATURE DATA
# ==========================================

OUTPUT_DIR = BASE_DIR / "datasets" / "processed"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

X.to_csv(OUTPUT_DIR / "X_features.csv", index=False)

y.to_csv(OUTPUT_DIR / "y_target.csv", index=False)

print("\nFeature file saved successfully!")
print("Target file saved successfully!")

print("\nFEATURE SELECTION COMPLETED!")
