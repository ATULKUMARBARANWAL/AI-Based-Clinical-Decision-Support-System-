
import pandas as pd
from pathlib import Path

# ==========================================
# STEP 1: LOAD CLEANED DATASET
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent

INPUT_PATH = (
    BASE_DIR / "datasets" / "processed"
    / "clinical_dataset_cleaned.csv"
)

OUTPUT_PATH = (
    BASE_DIR / "datasets" / "processed"
    / "clinical_dataset_encoded.csv"
)

df = pd.read_csv(INPUT_PATH)

print("\n========== ORIGINAL DATA ==========")
print(df.head())


# ==========================================
# STEP 2: BINARY ENCODING
# ==========================================

binary_columns = [
    "Fever",
    "Cough",
    "Fatigue",
    "Difficulty Breathing"
]

for column in binary_columns:
    df[column] = df[column].map({
        "No": 0,
        "Yes": 1
    })

print("\n========== BINARY ENCODING ==========")

print(df[binary_columns].head())


# ==========================================
# STEP 3: GENDER ENCODING
# ==========================================

df["Gender"] = df["Gender"].map({
    "Female": 0,
    "Male": 1
})


# ==========================================
# STEP 4: BLOOD PRESSURE ENCODING
# ==========================================

df["Blood Pressure"] = df["Blood Pressure"].map({
    "Low": 0,
    "Normal": 1,
    "High": 2
})


# ==========================================
# STEP 5: CHOLESTEROL ENCODING
# ==========================================

df["Cholesterol Level"] = df["Cholesterol Level"].map({
    "Low": 0,
    "Normal": 1,
    "High": 2
})


# ==========================================
# STEP 6: OUTCOME ENCODING
# ==========================================

df["Outcome Variable"] = df["Outcome Variable"].map({
    "Negative": 0,
    "Positive": 1
})


# ==========================================
# STEP 7: VALIDATE ENCODING
# ==========================================

print("\n========== ENCODED DATA ==========")

print(df.head(10))

print("\n========== DATA TYPES ==========")

print(df.dtypes)

print("\n========== MISSING VALUES ==========")

print(df.isnull().sum())


# ==========================================
# STEP 8: SAVE ENCODED DATASET
# ==========================================

df.to_csv(OUTPUT_PATH, index=False)

print("\n========== ENCODING SUMMARY ==========")

print("Total Records:", len(df))
print("Total Columns:", len(df.columns))

print("\nEncoded Dataset Saved At:")
print(OUTPUT_PATH)

print("\nDATA ENCODING COMPLETED!")
