
import joblib
import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "random_forest_model.pkl"

model = joblib.load(MODEL_PATH)

FEATURES = [
    "Fever",
    "Cough",
    "Fatigue",
    "Difficulty Breathing",
    "Age",
    "Gender",
    "Blood Pressure",
    "Cholesterol Level"
]

ENCODING = {
    "Fever": {"No": 0, "Yes": 1},
    "Cough": {"No": 0, "Yes": 1},
    "Fatigue": {"No": 0, "Yes": 1},
    "Difficulty Breathing": {"No": 0, "Yes": 1},
    "Gender": {"Female": 0, "Male": 1},
    "Blood Pressure": {"Low": 0, "Normal": 1, "High": 2},
    "Cholesterol Level": {"Low": 0, "Normal": 1, "High": 2}
}


def predict_outcome(patient_data: dict):

    encoded_data = {}

    for feature in FEATURES:
        value = patient_data[feature]

        if feature in ENCODING:
            if value not in ENCODING[feature]:
                raise ValueError(f"Invalid value for {feature}: {value}")

            value = ENCODING[feature][value]

        encoded_data[feature] = value

    input_data = pd.DataFrame(
        [[encoded_data[feature] for feature in FEATURES]],
        columns=FEATURES
    )

    prediction = model.predict(input_data)[0]
    probability = model.predict_proba(input_data)[0].max()

    return {
        "predicted_class": int(prediction),
        "model_confidence": round(float(probability), 4)
    }
