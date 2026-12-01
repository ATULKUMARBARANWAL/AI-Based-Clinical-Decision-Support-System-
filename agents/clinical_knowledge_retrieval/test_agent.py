
from agents.clinical_knowledge_retrieval.agent import (
    ClinicalKnowledgeRetrievalAgent
)


def main():

    # Step 1: Initialize agent
    agent = ClinicalKnowledgeRetrievalAgent()

    # Step 2: Sample patient data (synthetic test data)
    patient_data = {
        "Fever": "Yes",
        "Cough": "No",
        "Fatigue": "Yes",
        "Difficulty Breathing": "No"
    }

    # Step 3: Sample knowledge base
    # These are demonstration entries, not verified clinical guidance.
    knowledge_base = [

        {
            "title": "Fever Information",
            "content": "General information about reported fever symptoms.",
            "keywords": ["fever", "temperature"],
            "source": "Demo Knowledge Base"
        },

        {
            "title": "Fatigue Information",
            "content": "General information about reported fatigue symptoms.",
            "keywords": ["fatigue", "tiredness"],
            "source": "Demo Knowledge Base"
        },

        {
            "title": "Cough Information",
            "content": "General information about cough symptoms.",
            "keywords": ["cough", "respiratory"],
            "source": "Demo Knowledge Base"
        },

        {
            "title": "Blood Pressure Information",
            "content": "General information about blood pressure measurements.",
            "keywords": ["blood pressure", "systolic", "diastolic"],
            "source": "Demo Knowledge Base"
        }

    ]

    # Step 4: Run agent
    result = agent.retrieve(
        patient_data,
        knowledge_base
    )

    # Step 5: Display result
    print("\n========== CLINICAL KNOWLEDGE RETRIEVAL ==========")

    print("\nAgent:", result["agent"])

    print("\nReported Symptoms:")
    print(result["reported_symptoms"])

    print("\nKnowledge Found:")
    print(result["knowledge_found"])

    print("\nRetrieved Knowledge:")

    for item in result["retrieved_knowledge"]:

        print("\nTitle:", item["title"])
        print("Content:", item["content"])
        print("Source:", item["source"])
        print("Matched Keywords:", item["matched_keywords"])

    print("\nStatus:", result["status"])

    print(
        "Clinician Review Required:",
        result["requires_clinician_review"]
    )

    print(
        "Is Medical Diagnosis:",
        result["is_medical_diagnosis"]
    )

    print("\n==================================================")


if __name__ == "__main__":
    main()
