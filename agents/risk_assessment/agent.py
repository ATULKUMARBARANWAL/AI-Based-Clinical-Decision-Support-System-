
class RiskAssessmentAgent:

    def __init__(self):
        self.name = "Risk Assessment Agent"

    def analyze(self, prediction_result: dict):

        predicted_class = prediction_result.get("predicted_class")
        confidence = prediction_result.get("model_confidence")

        if predicted_class not in [0, 1]:
            raise ValueError("Invalid prediction class")

        if not isinstance(confidence, (int, float)) or not 0 <= confidence <= 1:
            raise ValueError("Invalid model confidence")

        prediction_label = (
            "Positive" if predicted_class == 1 else "Negative"
        )

        return {
            "agent": self.name,
            "prediction_label": prediction_label,
            "model_confidence": confidence,
            "assessment": (
                "The model returned a Positive classification."
                if predicted_class == 1
                else "The model returned a Negative classification."
            ),
            "requires_clinician_review": True,
            "is_medical_diagnosis": False
        }
