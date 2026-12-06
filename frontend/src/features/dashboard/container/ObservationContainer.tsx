"use client";
import { useEffect, useState } from "react";
import ObservationSection from "../sections/ObservationSection";
import { getMyPatients, getObservations, createObservation } from "../services/clinical.service";
import type { ClinicalPatient, Observation, ObservationInput } from "../types/clinical.types";
export default function ObservationContainer({ initialPatientId }: { initialPatientId: string }) {
  const [patients, setPatients] = useState<ClinicalPatient[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => { let active = true; Promise.all([getMyPatients(),getObservations()]).then(([p,o]) => { if(active) { setPatients(p); setObservations(o); } }).catch(e => { if(active) setError(e instanceof Error ? e.message : "Unable to load observations."); }).finally(() => { if(active) setLoading(false); }); return () => { active = false; }; }, []);
  async function onSave(data: ObservationInput) {
    setBusy(true); setError(""); setMessage("");
    try { const saved = await createObservation(data); setObservations(old => [saved.observation, ...old]); const evaluation = saved.monitoringEvaluation; setMessage(`Observation saved successfully. Plans checked: ${evaluation.plansChecked}; breached plans: ${evaluation.thresholdBreachesFound}; alerts created: ${evaluation.alertsCreated}.`); return true; }
    catch(e) { setError(e instanceof Error ? e.message : "Unable to save observation."); return false; }
    finally { setBusy(false); }
  }
  return <ObservationSection {...{ patients, observations, initialPatientId, busy, loading, error, message, onSave }} />;
}
