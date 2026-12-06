import { api } from "@/features/auth/services/api";
import type { ClinicalPatient, PatientInput, ClinicalDoctor, Assignment, ObservationInput, Observation } from "../types/clinical.types";
export async function getPatients(): Promise<ClinicalPatient[]> { return api("/patients"); }
export async function createPatient(data: PatientInput) { return api("/patients", { method: "POST", body: JSON.stringify(data) }); }
export async function getDoctors(): Promise<ClinicalDoctor[]> { const result = await api("/users/doctors"); return result.doctors; }
export async function getAssignments(): Promise<Assignment[]> { return api("/patient-assignments"); }
export async function assignPatient(patientId: string, doctorId: string) { return api("/patient-assignments", { method: "POST", body: JSON.stringify({ patientId, doctorId }) }); }
export async function getMyPatients(): Promise<ClinicalPatient[]> { const assignments: Assignment[] = await api("/patient-assignments/my-patients"); return assignments.map(a => a.patient); }
export async function getObservations(): Promise<Observation[]> { return api("/observations"); }
export async function createObservation(data: ObservationInput) { return api("/observations", { method: "POST", body: JSON.stringify(data) }); }
