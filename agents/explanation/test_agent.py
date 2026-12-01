
from agents.explanation.agent import ExplanationAgent


def main():

    # 1. Initialize Explanation Agent
    agent = ExplanationAgent()

    # 2. Synthetic ML prediction result
    prediction_result = {
        "predicted_class": 1,
        "model_confidence": 0.7408
    }

    # 3. Risk assessment result
    risk_result = {
        "prediction_label": "Positive",
        "model_confidence": 0.7408
    }

    # 4. Trend analysis result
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

    # 5. Symptom analysis result
    symptom_result = {
        "reported_symptoms": [
            "Fever",
            "Fatigue"
        ],
        "total_symptoms": 2
    }

    # 6. Data validation result
    validation_result = {
        "is_valid": True,
        "errors": [],
        "warnings": []
    }

    # 7. Generate explanation
    result = agent.generate_explanation(
        prediction_result=prediction_result,
        risk_result=risk_result,
        trend_result=trend_result,
        symptom_result=symptom_result,
        validation_result=validation_result
    )

    # 8. Display output
    print("\n========== EXPLANATION AGENT ==========")

    print("\nAgent:", result["agent"])

    print("\nTotal Explanations:", result["total_explanations"])

    print("\nDetailed Explanations:")

    for index, item in enumerate(
        result["explanations"], start=1
    ):

        print(f"\nExplanation {index}")
        print("Category:", item["category"])
        print("Details:", item["explanation"])

    print("\nSummary:")
    print(result["summary"])

    print(
        "\nClinician Review Required:",
        result["requires_clinician_review"]
    )

    print(
        "Is Medical Diagnosis:",
        result["is_medical_diagnosis"]
    )

    print("\n=======================================")


if __name__ == "__main__":
    main()
