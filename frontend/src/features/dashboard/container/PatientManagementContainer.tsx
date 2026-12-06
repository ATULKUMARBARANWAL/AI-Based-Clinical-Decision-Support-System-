"use client";
import { useEffect, useState } from "react";
import PatientManagementSection from "../sections/PatientManagementSection";
import { getPatients, getDoctors, getAssignments, createPatient, assignPatient } from "../services/clinical.service";
import type { ClinicalPatient, ClinicalDoctor, Assignment, PatientInput } from "../types/clinical.types";
export default function PatientManagementContainer({ onChanged }: { onChanged: () => void }) {
  const [patients, setPatients] = useState<ClinicalPatient[]>([]);
  const [doctors, setDoctors] = useState<ClinicalDoctor[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function refresh() {
    setLoading(true);
    try { const [p,d,a] = await Promise.all([getPatients(),getDoctors(),getAssignments()]); setPatients(p); setDoctors(d); setAssignments(a); }
    catch(e) { setError(e instanceof Error ? e.message : "Unable to load patients."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);
  async function onCreate(data: PatientInput) {
    setBusy(true); setError(""); setMessage("");
    try { await createPatient(data); setMessage("Patient created successfully."); await refresh(); onChanged(); return true; }
    catch(e) { setError(e instanceof Error ? e.message : "Unable to create patient."); return false; }
    finally { setBusy(false); }
  }
  async function onAssign(patientId: string, doctorId: string) {
    setError(""); setMessage("");
    try { await assignPatient(patientId, doctorId); setMessage("Patient assigned successfully."); await refresh(); }
    catch(e) { setError(e instanceof Error ? e.message : "Unable to assign patient."); }
  }
  return <PatientManagementSection {...{ patients, doctors, assignments, loading, busy, error, message, onCreate, onAssign }} />;
}
