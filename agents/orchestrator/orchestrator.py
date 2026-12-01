
from agents.risk_assessment.agent import RiskAssessmentAgent
from agents.symptom_analysis.agent import SymptomAnalysisAgent
from agents.recommendation.agent import RecommendationAgent
from agents.data_validation.agent import DataValidationAgent
from agents.trend_analysis.agent import TrendAnalysisAgent

from agents.clinical_knowledge_retrieval.agent import (
    ClinicalKnowledgeRetrievalAgent
)

from agents.personalised_alert.agent import (
    PersonalisedAlertAgent
)

from agents.explanation.agent import (
    ExplanationAgent
)

from agents.human_review.agent import (
    HumanReviewAgent
)


class AgentOrchestrator:

    def __init__(self):

        # 1-5: Initialize existing agents
        self.risk_agent = RiskAssessmentAgent()
        self.symptom_agent = SymptomAnalysisAgent()
        self.recommendation_agent = RecommendationAgent()
        self.validation_agent = DataValidationAgent()
        self.trend_agent = TrendAnalysisAgent()

        # 6-9: Initialize new agents
        self.knowledge_agent = ClinicalKnowledgeRetrievalAgent()
        self.alert_agent = PersonalisedAlertAgent()
        self.explanation_agent = ExplanationAgent()
        self.human_review_agent = HumanReviewAgent()

    def run_workflow(
        self,
        patient_data: dict,
        prediction_result: dict,
        observation_data: dict = None,
        observation_history: list = None,
        knowledge_base: list = None
    ):

        # =====================================
        # 1. DATA VALIDATION AGENT
        # =====================================

        validation_result = None

        if observation_data is not None:
            validation_result = self.validation_agent.validate(
                observation_data
            )

        # =====================================
        # 2. TREND ANALYSIS AGENT
        # =====================================

        trend_result = None

        if observation_history is not None:
            trend_result = self.trend_agent.analyze(
                observation_history
            )

        elif observation_data is not None:
            trend_result = self.trend_agent.analyze(
                [observation_data]
            )

        # =====================================
        # 3. RISK ASSESSMENT AGENT
        # =====================================

        risk_result = self.risk_agent.analyze(
            prediction_result
        )

        # =====================================
        # 4. SYMPTOM ANALYSIS AGENT
        # =====================================

        symptom_result = self.symptom_agent.analyze(
            patient_data
        )

        # =====================================
        # 5. RECOMMENDATION AGENT
        # =====================================

        recommendation_result = (
            self.recommendation_agent.generate_recommendations(
                risk_result,
                symptom_result
            )
        )

        # =====================================
        # 6. CLINICAL KNOWLEDGE RETRIEVAL AGENT
        # =====================================

        knowledge_result = self.knowledge_agent.retrieve(
            patient_data=patient_data,
            knowledge_base=knowledge_base or []
        )

        # =====================================
        # 7. PERSONALISED ALERT AGENT
        # =====================================

        alert_result = self.alert_agent.generate_alerts(
            patient_data=patient_data,
            validation_result=validation_result or {},
            trend_result=trend_result or {},
            risk_result=risk_result,
            symptom_result=symptom_result
        )

        # =====================================
        # 8. EXPLANATION AGENT
        # =====================================

        explanation_result = (
            self.explanation_agent.generate_explanation(
                prediction_result=prediction_result,
                risk_result=risk_result,
                trend_result=trend_result or {},
                symptom_result=symptom_result,
                validation_result=validation_result or {}
            )
        )

        # =====================================
        # 9. HUMAN REVIEW & ESCALATION AGENT
        # =====================================

        # Collect results from previous agents
        workflow_results = {
            "data_validation": validation_result,
            "trend_analysis": trend_result,
            "risk_assessment": risk_result,
            "symptom_analysis": symptom_result,
            "recommendations": recommendation_result,
            "clinical_knowledge": knowledge_result,
            "personalised_alerts": alert_result,
            "explanation": explanation_result
        }

        # Create clinician review case
        human_review_result = (
            self.human_review_agent.create_review_case(
                patient_data=patient_data,
                workflow_results=workflow_results
            )
        )

        # =====================================
        # FINAL WORKFLOW RESPONSE
        # =====================================

        return {
            "workflow": "completed",

            "data_validation": validation_result,

            "trend_analysis": trend_result,

            "risk_assessment": risk_result,

            "symptom_analysis": symptom_result,

            "recommendations": recommendation_result,

            "clinical_knowledge": knowledge_result,

            "personalised_alerts": alert_result,

            "explanation": explanation_result,

            "human_review": human_review_result,

            "requires_clinician_review": True
        }
