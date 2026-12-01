
from datetime import datetime, timezone


class HumanReviewAgent:

    def __init__(self):
        self.name = "Human Review and Escalation Agent"

    def create_review_case(
        self,
        patient_data: dict,
        workflow_results: dict
    ):

        # 1. Collect workflow information
        risk_result = workflow_results.get(
            "risk_assessment", {}
        )

        alert_result = workflow_results.get(
            "personalised_alerts", {}
        )

        explanation_result = workflow_results.get(
            "explanation", {}
        )

        # 2. Prepare review information
        review_case = {
            "patient_id": patient_data.get("patient_id"),
            "patient_name": patient_data.get("name"),
            "model_classification": risk_result.get(
                "prediction_label"
            ),
            "total_alerts": alert_result.get(
                "total_alerts", 0
            ),
            "total_explanations": explanation_result.get(
                "total_explanations", 0
            )
        }

        # 3. Create clinician review case
        return {
            "agent": self.name,
            "review_case": review_case,
            "review_status": "pending",
            "escalation_required": True,
            "escalation_reason": (
                "Clinical decision support outputs "
                "require review by an authorised clinician."
            ),
            "created_at": datetime.now(
                timezone.utc
            ).isoformat(),
            "requires_clinician_review": True,
            "autonomous_medical_decision": False
        }

    def update_review_status(
        self,
        review_result: str,
        clinician_id: str
    ):

        allowed_statuses = [
            "approved",
            "rejected",
            "additional_review_required"
        ]

        if review_result not in allowed_statuses:
            raise ValueError("Invalid review status")

        if not clinician_id:
            raise ValueError("Clinician ID is required")

        return {
            "agent": self.name,
            "review_status": review_result,
            "reviewed_by": clinician_id,
            "reviewed_at": datetime.now(
                timezone.utc
            ).isoformat(),
            "requires_clinician_review": (
                review_result == "additional_review_required"
            ),
            "autonomous_medical_decision": False
        }
