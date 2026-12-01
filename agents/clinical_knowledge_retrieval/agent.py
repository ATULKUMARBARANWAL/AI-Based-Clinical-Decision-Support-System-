
class ClinicalKnowledgeRetrievalAgent:

    def __init__(self):
        self.name = "Clinical Knowledge Retrieval Agent"

    def retrieve(
        self,
        patient_data: dict,
        knowledge_base: list
    ):

        # Step 1: Extract reported symptoms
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

        # Step 2: Prepare search keywords
        search_keywords = [
            symptom.lower()
            for symptom in reported_symptoms
        ]

        # Step 3: Search knowledge base
        retrieved_knowledge = []

        for item in knowledge_base:

            title = item.get("title", "").lower()
            content = item.get("content", "").lower()
            keywords = [
                keyword.lower()
                for keyword in item.get("keywords", [])
            ]

            searchable_text = (
                title + " " + content + " " +
                " ".join(keywords)
            )

            matched_keywords = [
                keyword
                for keyword in search_keywords
                if keyword in searchable_text
            ]

            if matched_keywords:

                retrieved_knowledge.append({
                    "title": item.get("title"),
                    "content": item.get("content"),
                    "source": item.get("source"),
                    "matched_keywords": matched_keywords
                })

        # Step 4: Return results
        return {
            "agent": self.name,
            "reported_symptoms": reported_symptoms,
            "knowledge_found": len(retrieved_knowledge),
            "retrieved_knowledge": retrieved_knowledge,
            "status": (
                "completed"
                if retrieved_knowledge
                else "no_relevant_knowledge_found"
            ),
            "requires_clinician_review": True,
            "is_medical_diagnosis": False
        }
