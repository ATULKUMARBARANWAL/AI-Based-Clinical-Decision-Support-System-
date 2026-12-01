
from agents.orchestrator.orchestrator import AgentOrchestrator


orchestrator = AgentOrchestrator()

patient_data = {
    "Fever": "Yes",
    "Cough": "No",
    "Fatigue": "Yes",
    "Difficulty Breathing": "No",
    "Age": 25,
    "Gender": "Male",
    "Blood Pressure": "Normal",
    "Cholesterol Level": "High"
}

prediction_result = {
    "predicted_class": 1,
    "model_confidence": 0.7247
}

observation_data = {
    "heartRate": 78,
    "systolicBP": 120,
    "diastolicBP": 80,
    "spo2": 98,
    "temperature": 37,
    "glucose": 95,
    "recordedAt": "2026-11-29T11:18:25.231Z"
}

result = orchestrator.run_workflow(
    patient_data,
    prediction_result,
    observation_data
)

print("\n===== AGENT ORCHESTRATOR RESULT =====")
print(result)
