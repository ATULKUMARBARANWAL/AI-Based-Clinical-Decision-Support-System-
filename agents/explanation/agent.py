
class ExplanationAgent:

    def __init__(self):
        self.name = "Explanation Agent"

    def generate_explanation(
        self,
        prediction_result: dict,
        risk_result: dict,
        trend_result: dict,
        symptom_result: dict,
        validation_result: dict
    ):

        explanations = []

        # 1. ML Prediction Explanation
        if prediction_result:

            predicted_class = prediction_result.get(
                "predicted_class"
            )

            confidence = prediction_result.get(
                "model_confidence"
            )

            explanations.append({
                "category": "ML Prediction",
                "explanation": (
                    f"The ML model returned class "
                    f"{predicted_class} with confidence "
                    f"{confidence}."
                )
            })

        # 2. Risk Assessment Explanation
        if risk_result:

            label = risk_result.get("prediction_label")

            explanations.append({
                "category": "Risk Assessment",
                "explanation": (
                    f"The Risk Assessment Agent reported "
                    f"a {label} model classification."
                )
            })

        # 3. Symptom Explanation
        if symptom_result:

            symptoms = symptom_result.get(
                "reported_symptoms", []
            )

            if symptoms:
                explanations.append({
                    "category": "Symptoms",
                    "explanation": (
                        "The patient reported: "
                        + ", ".join(symptoms)
                    )
                })

        # 4. Trend Explanation
        if trend_result:

            trends = trend_result.get("trends", {})

            for measurement, result in trends.items():

                if result.get("status") == "insufficient_data":
                    continue

                explanations.append({
                    "category": "Trend Analysis",
                    "explanation": (
                        f"{measurement} changed from "
                        f"{result.get('previous_value')} to "
                        f"{result.get('latest_value')}. "
                        f"Direction: {result.get('direction')}."
                    )
                })

        # 5. Data Validation Explanation
        if validation_result:

            is_valid = validation_result.get(
                "is_valid", False
            )

            explanations.append({
                "category": "Data Validation",
                "explanation": (
                    "Observation data passed validation checks."
                    if is_valid
                    else "Observation data contains validation errors."
                )
            })

        # 6. Final Response
        return {
            "agent": self.name,
            "total_explanations": len(explanations),
            "explanations": explanations,
            "summary": (
                "The system has summarized the available "
                "model results, symptoms, trends and data "
                "validation findings for clinician review."
            ),
            "requires_clinician_review": True,
            "is_medical_diagnosis": False
        }
