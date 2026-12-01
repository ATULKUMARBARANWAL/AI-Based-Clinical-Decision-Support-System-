
class SymptomAnalysisAgent:

    def __init__(self):
        self.name = "Symptom Analysis Agent"

    def analyze(self, patient_data: dict):

        symptoms = [
            "Fever",
            "Cough",
            "Fatigue",
            "Difficulty Breathing"
        ]

        reported_symptoms = [
            symptom
            for symptom in symptoms
            if patient_data.get(symptom) == "Yes"
        ]

        return {
            "agent": self.name,
            "reported_symptoms": reported_symptoms,
            "total_symptoms": len(reported_symptoms),
            "assessment": (
                "Difficulty breathing was reported. "
                "Prompt clinician assessment is recommended."
                if patient_data.get("Difficulty Breathing") == "Yes"
                else "Symptoms recorded for clinician review."
            ),
            "requires_clinician_review": True
        }
