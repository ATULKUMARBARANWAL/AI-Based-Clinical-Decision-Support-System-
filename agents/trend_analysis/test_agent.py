
from agents.trend_analysis.agent import TrendAnalysisAgent


agent = TrendAnalysisAgent()

# Sample patient observations
observations = [
    {
        "heartRate": 72,
        "systolicBP": 118,
        "diastolicBP": 78,
        "spo2": 98,
        "temperature": 36.8,
        "glucose": 90,
        "recordedAt": "2026-11-28T10:00:00Z"
    },
    {
        "heartRate": 85,
        "systolicBP": 125,
        "diastolicBP": 82,
        "spo2": 95,
        "temperature": 37.2,
        "glucose": 105,
        "recordedAt": "2026-11-29T10:00:00Z"
    }
]

result = agent.analyze(observations)

print("\n========== TREND ANALYSIS RESULT ==========")

for key, value in result.items():
    print(f"{key}: {value}")
