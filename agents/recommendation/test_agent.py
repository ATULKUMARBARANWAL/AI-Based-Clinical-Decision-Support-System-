from agent import RecommendationAgent

agent = RecommendationAgent()

risk_result = {
    "prediction_label": "Positive",
    "model_confidence": 0.7247
}

symptom_result = {
    "reported_symptoms": ["Fever", "Fatigue"],
    "total_symptoms": 2
}

result = agent.generate_recommendations(
    risk_result,
    symptom_result
)

print("\n===== RECOMMENDATION AGENT =====")
print(result)