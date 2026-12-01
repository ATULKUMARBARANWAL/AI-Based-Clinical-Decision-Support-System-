
from datetime import datetime


class TrendAnalysisAgent:

    def __init__(self):
        self.name = "Trend Analysis Agent"

        self.measurements = [
            "heartRate",
            "systolicBP",
            "diastolicBP",
            "spo2",
            "temperature",
            "glucose"
        ]

    def analyze(self, observations: list):

        if not observations:
            return {
                "agent": self.name,
                "status": "insufficient_data",
                "message": "No observations available for trend analysis.",
                "trends": {},
                "requires_clinician_review": True
            }

        # Sort observations by recordedAt
        sorted_observations = sorted(
            observations,
            key=lambda item: self._parse_date(item.get("recordedAt"))
        )

        trends = {}

        for measurement in self.measurements:

            # Collect available values
            values = [
                item.get(measurement)
                for item in sorted_observations
                if item.get(measurement) is not None
            ]

            # At least two values are required
            if len(values) < 2:
                trends[measurement] = {
                    "status": "insufficient_data",
                    "message": "At least two readings are required."
                }
                continue

            previous_value = values[-2]
            latest_value = values[-1]

            change = latest_value - previous_value

            if change > 0:
                direction = "increasing"
            elif change < 0:
                direction = "decreasing"
            else:
                direction = "stable"

            trends[measurement] = {
                "previous_value": previous_value,
                "latest_value": latest_value,
                "change": round(change, 2),
                "direction": direction
            }

        return {
            "agent": self.name,
            "status": "completed",
            "observations_analyzed": len(sorted_observations),
            "trends": trends,
            "requires_clinician_review": True,
            "is_medical_diagnosis": False
        }

    @staticmethod
    def _parse_date(value):

        if isinstance(value, datetime):
            return value

        if isinstance(value, str):
            return datetime.fromisoformat(
                value.replace("Z", "+00:00")
            )

        return datetime.min
