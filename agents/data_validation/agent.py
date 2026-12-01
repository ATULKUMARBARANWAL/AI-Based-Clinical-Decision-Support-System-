
from datetime import datetime, timezone


class DataValidationAgent:

    def __init__(self):
        self.name = "Data Validation Agent"

    def validate(self, observation: dict):

        errors = []
        warnings = []

        fields = [
            "heartRate",
            "systolicBP",
            "diastolicBP",
            "spo2",
            "temperature",
            "glucose"
        ]

        # Check missing measurements
        for field in fields:
            if observation.get(field) is None:
                warnings.append(f"Missing measurement: {field}")

        # Validate measurement ranges
        ranges = {
            "heartRate": (20, 250),
            "systolicBP": (50, 300),
            "diastolicBP": (30, 200),
            "spo2": (0, 100),
            "temperature": (25, 45),
            "glucose": (10, 1000)
        }

        for field, (minimum, maximum) in ranges.items():
            value = observation.get(field)

            if value is not None:
                if not isinstance(value, (int, float)):
                    errors.append(f"Invalid numeric value: {field}")
                elif not minimum <= value <= maximum:
                    errors.append(f"Out-of-range value: {field}")

        # Check blood pressure consistency
        systolic = observation.get("systolicBP")
        diastolic = observation.get("diastolicBP")

        if (
            systolic is not None
            and diastolic is not None
            and systolic <= diastolic
        ):
            errors.append("Systolic BP must be greater than diastolic BP")

        # Check delayed readings
        recorded_at = observation.get("recordedAt")

        if recorded_at:
            try:
                if isinstance(recorded_at, str):
                    recorded_at = datetime.fromisoformat(
                        recorded_at.replace("Z", "+00:00")
                    )

                if recorded_at.tzinfo is None:
                    recorded_at = recorded_at.replace(
                        tzinfo=timezone.utc
                    )

                age_seconds = (
                    datetime.now(timezone.utc) - recorded_at
                ).total_seconds()

                if age_seconds < 0:
                    errors.append("Observation timestamp is in the future")
                elif age_seconds > 86400:
                    warnings.append("Observation is older than 24 hours")

            except (ValueError, TypeError):
                errors.append("Invalid observation timestamp")

        return {
            "agent": self.name,
            "is_valid": len(errors) == 0,
            "errors": errors,
            "warnings": warnings,
            "requires_clinician_review": True
        }
