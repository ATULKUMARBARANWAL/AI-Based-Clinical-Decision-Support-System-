
import pandas as pd
from pathlib import Path

# ==========================================
# STEP 1: PATH CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent

RAW_PATH = BASE_DIR / "datasets" / "raw" / "clinical_dataset.csv"

PROCESSED_DIR = BASE_DIR / "datasets" / "processed"

OUTPUT_PATH = PROCESSED_DIR / "clinical_dataset_cleaned.csv"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)


# ==========================================
# STEP 2: LOAD ORIGINAL DATASET
# ==========================================

df = pd.read_csv(RAW_PATH)

print("\n========== ORIGINAL DATASET ==========")
print("Original Records:", len(df))


# ==========================================
# STEP 3: CLEAN COLUMN NAMES
# ==========================================

df.columns = df.columns.str.strip()

# Remove unnecessary spaces from text values
for column in df.select_dtypes(include=["str"]).columns:
    df[column] = df[column].str.strip()


# ==========================================
# STEP 4: CHECK MISSING VALUES
# ==========================================

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())


# ==========================================
# STEP 5: CHECK DUPLICATES
# ==========================================

print("\n========== DUPLICATE REMOVAL ==========")

before = len(df)

# Remove exact duplicate rows
df = df.drop_duplicates().copy()

after = len(df)

print("Records Before:", before)
print("Records After:", after)
print("Duplicates Removed:", before - after)


# ==========================================
# STEP 6: CHECK CATEGORICAL VALUES
# ==========================================

print("\n========== CATEGORICAL VALUE CHECK ==========")

categorical_columns = [
    "Disease",
    "Fever",
    "Cough",
    "Fatigue",
    "Difficulty Breathing",
    "Gender",
    "Blood Pressure",
    "Cholesterol Level",
    "Outcome Variable"
]

for column in categorical_columns:

    print(f"\n{column}:")
    print(df[column].value_counts(dropna=False))


# ==========================================
# STEP 7: CHECK AGE
# ==========================================

print("\n========== AGE VALIDATION ==========")

print("Minimum Age:", df["Age"].min())
print("Maximum Age:", df["Age"].max())

invalid_age = df[
    (df["Age"] < 0) | (df["Age"] > 120)
]

print("Invalid Age Records:", len(invalid_age))


# ==========================================
# STEP 8: SAVE CLEANED DATASET
# ==========================================

df.to_csv(OUTPUT_PATH, index=False)

print("\n========== CLEANING SUMMARY ==========")

print("Final Records:", len(df))
print("Final Columns:", len(df.columns))
print("Missing Values:", df.isnull().sum().sum())
print("Remaining Duplicates:", df.duplicated().sum())

print("\nCleaned Dataset Saved At:")
print(OUTPUT_PATH)

print("\nDATA CLEANING COMPLETED SUCCESSFULLY!")
