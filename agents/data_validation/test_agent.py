
from agents.data_validation.agent import DataValidationAgent

agent = DataValidationAgent()

sample_observation = {
    "heartRate": 78,
    "systolicBP": 120,
    "diastolicBP": 80,
    "spo2": 98,
    "temperature": 37,
    "glucose": 95,
    "recordedAt": "2026-11-29T11:18:25.231Z"
}

result = agent.validate(sample_observation)

print(result)
