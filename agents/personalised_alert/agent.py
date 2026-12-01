
class PersonalisedAlertAgent:

    def __init__(self):
        self.name = "Personalised Alert Agent"

    def generate_alerts(
        self,
        patient_data: dict,
        validation_result: dict,
        trend_result: dict,
        risk_result: dict,
        symptom_result: dict
    ):

        alerts = []

        # 1. Data validation alerts
        if validation_result:

            if not validation_result.get("is_valid", True):
                alerts.append({
                    "type": "data_quality",
                    "priority": "review_required",
                    "message": "Clinical observation data contains validation errors."
                })

            for warning in validation_result.get("warnings", []):
                alerts.append({
                    "type": "data_quality",
                    "priority": "review_required",
                    "message": warning
                })

        # 2. Trend analysis information
        if trend_result:

            trends = trend_result.get("trends", {})

            for measurement, result in trends.items():

                if result.get("status") == "insufficient_data":
                    continue

                direction = result.get("direction")

                if direction in ["increasing", "decreasing"]:
                    alerts.append({
                        "type": "trend_information",
                        "priority": "review_required",
                        "measurement": measurement,
                        "message": (
                            f"{measurement} is {direction}. "
                            "Review the historical readings."
                        )
                    })

        # 3. Risk model classification
        if risk_result:

            if risk_result.get("prediction_label") == "Positive":
                alerts.append({
                    "type": "model_result",
                    "priority": "review_required",
                    "message": "The ML model returned a Positive classification. Clinician review is required."
                })

        # 4. Symptom information
        if symptom_result:

            reported_symptoms = symptom_result.get(
                "reported_symptoms", []
            )

            if reported_symptoms:
                alerts.append({
                    "type": "symptom_information",
                    "priority": "review_required",
                    "message": (
                        "Reported symptoms require clinician review: "
                        + ", ".join(reported_symptoms)
                    )
                })

        # 5. Final response
        return {
            "agent": self.name,
            "total_alerts": len(alerts),
            "alerts": alerts,
            "status": "completed",
            "requires_clinician_review": True,
            "autonomous_medical_action": False
        }
