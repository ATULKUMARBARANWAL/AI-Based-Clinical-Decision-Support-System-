
from agents.human_review.agent import HumanReviewAgent


def main():

    # 1. Initialize agent
    agent = HumanReviewAgent()

    # 2. Synthetic patient data
    patient_data = {
        "patient_id": "PATIENT-001",
        "name": "Rahul Sharma",
        "age": 28
    }

    # 3. Sample outputs from other agents
    workflow_results = {

        "risk_assessment": {
            "prediction_label": "Positive",
            "model_confidence": 0.7408
        },

        "personalised_alerts": {
            "total_alerts": 5
        },

        "explanation": {
            "total_explanations": 7
        }
    }

    # 4. Create clinician review case
    review_case = agent.create_review_case(
        patient_data=patient_data,
        workflow_results=workflow_results
    )

    print("\n========== HUMAN REVIEW AGENT ==========")

    print("\nReview Case Created:")
    print(review_case)

    print("\nReview Status:")
    print(review_case["review_status"])

    print("\nEscalation Required:")
    print(review_case["escalation_required"])

    print("\nEscalation Reason:")
    print(review_case["escalation_reason"])

    # 5. Test clinician approval
    approval_result = agent.update_review_status(
        review_result="approved",
        clinician_id="CLINICIAN-001"
    )

    print("\n========== CLINICIAN APPROVAL ==========")

    print("Review Status:", approval_result["review_status"])
    print("Reviewed By:", approval_result["reviewed_by"])
    print("Reviewed At:", approval_result["reviewed_at"])

    print(
        "Further Review Required:",
        approval_result["requires_clinician_review"]
    )

    # 6. Test rejection
    rejection_result = agent.update_review_status(
        review_result="rejected",
        clinician_id="CLINICIAN-001"
    )

    print("\n========== CLINICIAN REJECTION ==========")

    print("Review Status:", rejection_result["review_status"])

    # 7. Test additional review
    additional_review = agent.update_review_status(
        review_result="additional_review_required",
        clinician_id="CLINICIAN-001"
    )

    print("\n========== ADDITIONAL REVIEW ==========")

    print("Review Status:", additional_review["review_status"])

    print(
        "Further Review Required:",
        additional_review["requires_clinician_review"]
    )

    print(
        "\nAutonomous Medical Decision:",
        approval_result["autonomous_medical_decision"]
    )

    print("\n=========================================")


if __name__ == "__main__":
    main()
