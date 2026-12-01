from agent import SymptomAnalysisAgent

agent = SymptomAnalysisAgent()

patient_data = {
    "Fever": "Yes",
    "Cough": "No",
    "Fatigue": "Yes",
    "Difficulty Breathing": "No"
}

result = agent.analyze(patient_data)

print("\n===== SYMPTOM ANALYSIS AGENT =====")
print(result)