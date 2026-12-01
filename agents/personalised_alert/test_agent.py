
from agents.personalised_alert.agent import PersonalisedAlertAgent


def main():

    # Step 1: Initialize agent
    agent = PersonalisedAlertAgent()

    # Step 2: Synthetic patient data
    patient_data = {
        "Fever": "Yes",
        "Cough": "No",
        "Fatigue": "Yes",
        "Difficulty Breathing": "No"
    }

    # Step 3: Sample Data Validation result
    validation_result = {
        "is_valid": True,
        "errors": [],
        "warnings": []
    }

    # Step 4: Sample Trend Analysis result
    trend_result = {
        "status": "completed",
        "trends": {
            "heartRate": {
                "previous_value": 78,
                "latest_value": 85,
                "change": 7,
                "direction": "increasing"
            },
            "spo2": {
                "previous_value": 98,
                "latest_value": 96,
                "change": -2,
                "direction": "decreasing"
            },
            "temperature": {
                "previous_value": 37.0,
                "latest_value": 37.2,
                "change": 0.2,
                "direction": "increasing"
            }
        }
    }

    # Step 5: Sample Risk Assessment result
    risk_result = {
        "prediction_label": "Positive",
        "model_confidence": 0.7408
    }

    # Step 6: Sample Symptom Analysis result
    symptom_result = {
        "reported_symptoms": [
            "Fever",
            "Fatigue"
        ],
        "total_symptoms": 2
    }

    # Step 7: Generate alerts
    result = agent.generate_alerts(
        patient_data=patient_data,
        validation_result=validation_result,
        trend_result=trend_result,
        risk_result=risk_result,
        symptom_result=symptom_result
    )

    # Step 8: Display output
    print("\n========== PERSONALISED ALERT AGENT ==========")

    print("\nAgent:", result["agent"])

    print("\nTotal Alerts:", result["total_alerts"])

    print("\nGenerated Alerts:")

    for index, alert in enumerate(result["alerts"], start=1):

        print(f"\nAlert {index}")
        print("Type:", alert["type"])
        print("Priority:", alert["priority"])
        print("Message:", alert["message"])

        if "measurement" in alert:
            print("Measurement:", alert["measurement"])

    print("\nStatus:", result["status"])

    print(
        "Clinician Review Required:",
        result["requires_clinician_review"]
    )

    print(
        "Autonomous Medical Action:",
        result["autonomous_medical_action"]
    )

    print("\n==============================================")


if __name__ == "__main__":
    main()
