
import sys
from pathlib import Path
from datetime import datetime

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, ConfigDict

# ==========================================
# PROJECT PATH CONFIGURATION
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

# ==========================================
# IMPORTS
# ==========================================

from prediction import predict_outcome
from agents.orchestrator.orchestrator import AgentOrchestrator

# ==========================================
# FASTAPI INITIALIZATION
# ==========================================

app = FastAPI(
    title="Agentic CDSS API",
    description="Agentic AI Based Clinical Decision Support System",
    version="1.0.0"
)

orchestrator = AgentOrchestrator()

# ==========================================
# PATIENT INPUT SCHEMA
# ==========================================

class PatientInput(BaseModel):

    model_config = ConfigDict(populate_by_name=True)

    Fever: str
    Cough: str
    Fatigue: str

    Difficulty_Breathing: str = Field(
        alias="Difficulty Breathing"
    )

    Age: int = Field(ge=19, le=90)

    Gender: str

    Blood_Pressure: str = Field(
        alias="Blood Pressure"
    )

    Cholesterol_Level: str = Field(
        alias="Cholesterol Level"
    )


# ==========================================
# CLINICAL OBSERVATION SCHEMA
# ==========================================

class ObservationInput(BaseModel):

    heartRate: float | None = None
    systolicBP: int | None = None
    diastolicBP: int | None = None
    spo2: float | None = None
    temperature: float | None = None
    glucose: float | None = None

    recordedAt: datetime | None = None


# ==========================================
# COMPLETE AGENT WORKFLOW INPUT
# ==========================================

class AgentWorkflowInput(PatientInput):

    observation_data: ObservationInput | None = None

    observation_history: list[ObservationInput] | None = None

    # Patient context for Human Review Agent
    patient_id: str | None = None

    patient_name: str | None = None


# ==========================================
# HOME ROUTE
# ==========================================

@app.get("/")
def home():

    return {
        "message": "Welcome to Agentic CDSS API",
        "status": "running"
    }


# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "project": "Agentic CDSS"
    }


# ==========================================
# ML PREDICTION API
# ==========================================

@app.post("/predict")
def predict(patient: PatientInput):

    try:

        patient_data = patient.model_dump(
            by_alias=True
        )

        result = predict_outcome(patient_data)

        return {
            "status": "success",
            "prediction": result
        }

    except (ValueError, KeyError) as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


# ==========================================
# COMPLETE 9-AGENT WORKFLOW API
# ==========================================

@app.post("/agent-workflow")
def agent_workflow(patient: AgentWorkflowInput):

    try:

        # =====================================
        # STEP 1: EXTRACT ML PATIENT DATA
        # =====================================

        # Exclude observation and patient context
        # so that ML receives only trained features.

        patient_data = patient.model_dump(
            by_alias=True,
            exclude={
                "observation_data",
                "observation_history",
                "patient_id",
                "patient_name"
            }
        )

        # =====================================
        # STEP 2: GENERATE ML PREDICTION
        # =====================================

        prediction_result = predict_outcome(
            patient_data
        )

        # =====================================
        # STEP 3: ADD PATIENT CONTEXT
        # =====================================

        # These fields are used by agents,
        # especially Human Review Agent.

        workflow_patient_data = {
            **patient_data,
            "patient_id": patient.patient_id,
            "name": patient.patient_name
        }

        # =====================================
        # STEP 4: EXTRACT LATEST OBSERVATION
        # =====================================

        observation_data = None

        if patient.observation_data is not None:

            observation_data = (
                patient.observation_data.model_dump(
                    mode="json"
                )
            )

        # =====================================
        # STEP 5: EXTRACT OBSERVATION HISTORY
        # =====================================

        observation_history = None

        if patient.observation_history is not None:

            observation_history = [
                observation.model_dump(mode="json")
                for observation in patient.observation_history
            ]

        # =====================================
        # STEP 6: EXECUTE ALL 9 AI AGENTS
        # =====================================

        workflow_result = orchestrator.run_workflow(

            patient_data=workflow_patient_data,

            prediction_result=prediction_result,

            observation_data=observation_data,

            observation_history=observation_history

        )

        # =====================================
        # STEP 7: RETURN COMPLETE WORKFLOW
        # =====================================

        return {

            "status": "success",

            "prediction": prediction_result,

            "patient_context": {
                "patient_id": patient.patient_id,
                "patient_name": patient.patient_name
            },

            "observation_history_received": (
                len(observation_history)
                if observation_history is not None
                else 0
            ),

            "agent_workflow": workflow_result

        }

    except (ValueError, KeyError) as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
