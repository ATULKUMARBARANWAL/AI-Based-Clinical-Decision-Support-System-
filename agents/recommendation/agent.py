
class RecommendationAgent:

    def __init__(self):
        self.name = "Recommendation Agent"

    def generate_recommendations(
        self,
        risk_result: dict,
        symptom_result: dict
    ):

        recommendations = []

        if risk_result.get("prediction_label") == "Positive":
            recommendations.append(
                "Review the positive model classification."
            )

        if "Difficulty Breathing" in symptom_result.get(
            "reported_symptoms", []
        ):
            recommendations.append(
                "Prompt clinician assessment of reported breathing difficulty."
            )

        if symptom_result.get("reported_symptoms"):
            recommendations.append(
                "Review the patient's reported symptoms and clinical history."
            )

        recommendations.append(
            "Verify findings before making any clinical decision."
        )

        return {
            "agent": self.name,
            "recommendations": recommendations,
            "requires_clinician_review": True,
            "autonomous_treatment": False
        }
