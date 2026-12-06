"use client";
import { useState } from "react";
import type { ClinicalPatient, ObservationInput } from "../types/clinical.types";
const fields = [
  { key: "heartRate", label: "Heart Rate (bpm)", step: "1" },
  { key: "systolicBP", label: "Systolic BP (mmHg)", step: "1" },
  { key: "diastolicBP", label: "Diastolic BP (mmHg)", step: "1" },
  { key: "spo2", label: "SpO2 (%)", step: "any" },
  { key: "temperature", label: "Temperature (°C)", step: "any" },
  { key: "glucose", label: "Blood Glucose (mg/dL)", step: "any" },
] as const;
const symptoms = [["fever", "Fever"], ["cough", "Cough"], ["fatigue", "Fatigue"], ["difficultyBreathing", "Difficulty Breathing"]] as const;
const categories = [
  ["bloodPressureCategory", "Blood Pressure Category", ["LOW", "NORMAL", "HIGH"]],
  ["cholesterolLevel", "Cholesterol Level", ["LOW", "NORMAL", "HIGH"]],
  ["sleepQuality", "Sleep Quality", ["POOR", "AVERAGE", "GOOD"]],
  ["activityLevel", "Activity Level", ["LOW", "MODERATE", "HIGH"]],
  ["medicationAdherence", "Medication Adherence", ["TAKEN", "MISSED", "NOT_APPLICABLE"]],
] as const;
function localNow() { const now = new Date(); return new Date(now.getTime() - now.getTimezoneOffset()*60000).toISOString().slice(0,16); }
export default function ObservationForm({ patients, initialPatientId, busy, onSave }: { patients: ClinicalPatient[]; initialPatientId: string; busy: boolean; onSave: (data: ObservationInput) => Promise<boolean> }) {
  const [patientId, setPatientId] = useState(initialPatientId);
  const [values, setValues] = useState<Record<string,string>>({});
  const [source, setSource] = useState("Manual");
  const [recordedAt, setRecordedAt] = useState(localNow);
  const [error, setError] = useState("");
  const patient = patients.find(p => p.id === patientId);
  return <form className="panel space-y-5" onSubmit={async e => {
    e.preventDefault(); setError("");
    if (!patient) { setError("Select an assigned patient."); return; }
    const data: ObservationInput = { patientId: patient.id, source: source.trim(), recordedAt: new Date(recordedAt).toISOString() };
    for (const f of fields) { const v = values[f.key]; if (v !== undefined && v.trim() !== "") data[f.key] = Number(v); }
    for (const [key] of symptoms) if (values[key]) Object.assign(data, { [key]: values[key] === "yes" });
    for (const [key] of categories) if (values[key]) Object.assign(data, { [key]: values[key] });
    if (values.painLevel) data.painLevel = Number(values.painLevel);
    for (const key of ["medicationName", "additionalSymptoms", "clinicalNotes"] as const) if (values[key]?.trim()) data[key] = values[key].trim();
    if (Object.keys(data).length === 3) { setError("Enter at least one clinical observation field."); return; }
    if (await onSave(data)) { setValues({}); setRecordedAt(localNow()); }
  }}>
    <h2 className="text-xl font-bold">Add Observation</h2>
    {!patients.length && <p className="muted">No assigned patients. Ask your administrator to assign a patient.</p>}
    <h3 className="font-semibold">1. Patient Details</h3><label className="block">Select Patient<select className="field" required value={patientId} onChange={e => { setPatientId(e.target.value); setValues({}); }}><option value="">Select assigned patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.name} · {p.id}</option>)}</select></label>
    <div className="grid sm:grid-cols-3 gap-4">{[["Patient Name",patient?.name],["Age",patient?.age],["Gender",patient?.gender]].map(([label,value]) => <label key={label}>{label}<input className="field bg-slate-50" readOnly value={value ?? ""} /></label>)}</div>
    <h3 className="font-semibold">2. Vital Signs</h3><div className="grid sm:grid-cols-2 gap-4">{fields.map(f => <label key={f.key}>{f.label}<input className="field" type="number" step={f.step} min={f.key === "temperature" ? undefined : 0} max={f.key === "spo2" ? 100 : undefined} value={values[f.key] ?? ""} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} /></label>)}
    </div>
    <h3 className="font-semibold">3. Symptoms</h3>
    <div className="grid sm:grid-cols-2 gap-4">{symptoms.map(([key,label]) => <label key={key}>{label}<select className="field" value={values[key] ?? ""} onChange={e => setValues(v => ({...v,[key]:e.target.value}))}><option value="">Not recorded</option><option value="yes">Yes</option><option value="no">No</option></select></label>)}</div>
    <h3 className="font-semibold">4. Additional Clinical Information</h3>
    <div className="grid sm:grid-cols-2 gap-4">{categories.slice(0,4).map(([key,label,options]) => <label key={key}>{label}<select className="field" value={values[key] ?? ""} onChange={e => setValues(v => ({...v,[key]:e.target.value}))}><option value="">Not recorded</option>{options.map(o => <option key={o} value={o}>{o}</option>)}</select></label>)}<label>Pain Level (0–10)<input className="field" type="number" min="0" max="10" step="1" value={values.painLevel ?? ""} onChange={e => setValues(v => ({...v,painLevel:e.target.value}))}/></label></div>
    <h3 className="font-semibold">5. Medication Information</h3>
    <div className="grid sm:grid-cols-2 gap-4"><label>Medication Name<input className="field" value={values.medicationName ?? ""} onChange={e => setValues(v => ({...v,medicationName:e.target.value}))}/></label><label>Medication Adherence<select className="field" value={values.medicationAdherence ?? ""} onChange={e => setValues(v => ({...v,medicationAdherence:e.target.value}))}><option value="">Not recorded</option>{categories[4][2].map(o => <option key={o}>{o}</option>)}</select></label></div>
    <h3 className="font-semibold">6. Clinical Notes</h3>
    {([ ["additionalSymptoms","Additional Symptoms"], ["clinicalNotes","Doctor's Notes"] ] as const).map(([key,label]) => <label className="block" key={key}>{label}<textarea className="field" rows={3} value={values[key] ?? ""} onChange={e => setValues(v => ({...v,[key]:e.target.value}))}/></label>)}
    <h3 className="font-semibold">7. Recording Details</h3><div className="grid sm:grid-cols-2 gap-4">
    <label>Data Source<input className="field" required value={source} onChange={e => setSource(e.target.value)} /></label>
    <label>Recorded Date &amp; Time (local)<input className="field" type="datetime-local" required value={recordedAt} onChange={e => setRecordedAt(e.target.value)} /></label></div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <button className="btn" type="submit" disabled={busy || !patient}>{busy ? "Saving..." : "Save Observation"}</button>
  </form>;
}
