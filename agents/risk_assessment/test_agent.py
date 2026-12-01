from agent import RiskAssessmentAgent

agent = RiskAssessmentAgent()

sample_prediction = {
    "predicted_class": 1,
    "model_confidence": 0.7247
}

result = agent.analyze(sample_prediction)

print("\n===== RISK ASSESSMENT AGENT =====")
print(result)