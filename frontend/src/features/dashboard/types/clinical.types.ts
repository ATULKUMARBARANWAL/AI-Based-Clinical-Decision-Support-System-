export type ClinicalPatient = { id: string; name: string; age: number; gender: string; createdAt?: string };
export type PatientInput = Omit<ClinicalPatient, "id" | "createdAt">;
export type ClinicalDoctor = { id: string; name: string; email: string; isActive: boolean; createdAt?: string };
export type Assignment = { id: string; patientId: string; doctorId: string; patient: ClinicalPatient; doctor?: ClinicalDoctor; createdAt?: string };
export type ObservationInput = { patientId: string; heartRate?: number; systolicBP?: number; diastolicBP?: number; spo2?: number; temperature?: number; glucose?: number; fever?: boolean; cough?: boolean; fatigue?: boolean; difficultyBreathing?: boolean; bloodPressureCategory?: "LOW" | "NORMAL" | "HIGH"; cholesterolLevel?: "LOW" | "NORMAL" | "HIGH"; painLevel?: number; sleepQuality?: "POOR" | "AVERAGE" | "GOOD"; activityLevel?: "LOW" | "MODERATE" | "HIGH"; medicationName?: string; medicationAdherence?: "TAKEN" | "MISSED" | "NOT_APPLICABLE"; additionalSymptoms?: string; clinicalNotes?: string; source: string; recordedAt: string };
export type Observation = ObservationInput & { id: string; patient: ClinicalPatient; createdAt?: string };
