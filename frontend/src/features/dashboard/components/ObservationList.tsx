"use client";
import { useState } from "react";
import type { Observation } from "../types/clinical.types";
const groups = [
  ["Vital Signs", [["heartRate","Heart Rate"],["systolicBP","Systolic BP"],["diastolicBP","Diastolic BP"],["spo2","SpO2"],["temperature","Temperature"],["glucose","Blood Glucose"]]],
  ["Symptoms", [["fever","Fever"],["cough","Cough"],["fatigue","Fatigue"],["difficultyBreathing","Difficulty Breathing"]]],
  ["Additional Clinical Information", [["bloodPressureCategory","Blood Pressure Category"],["cholesterolLevel","Cholesterol Level"],["painLevel","Pain Level"],["sleepQuality","Sleep Quality"],["activityLevel","Activity Level"]]],
  ["Medication Information", [["medicationName","Medication Name"],["medicationAdherence","Medication Adherence"]]],
  ["Clinical Notes", [["additionalSymptoms","Additional Symptoms"],["clinicalNotes","Doctor's Notes"]]],
] as const;
export default function ObservationList({ observations, title = "Recorded Observations" }: { observations: Observation[]; title?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const patient = observations.find(o => o.patientId === selected)?.patient;
  return <div className="panel space-y-4"><h2 className="text-xl font-bold">{title} ({observations.length})</h2>
    <div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead className="bg-blue-50"><tr>{["Patient","Recorded","Heart rate","BP","SpO2","Temperature","Glucose","Source"].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{observations.map(o => <tr key={o.id} className="border-b"><td className="p-3"><button className="text-blue-700 font-semibold underline" onClick={() => setSelected(o.patientId)}>{o.patient.name}</button></td><td className="p-3">{new Date(o.recordedAt).toLocaleString()}</td><td className="p-3">{o.heartRate ?? "—"}</td><td className="p-3">{o.systolicBP ?? "—"}/{o.diastolicBP ?? "—"}</td><td className="p-3">{o.spo2 ?? "—"}</td><td className="p-3">{o.temperature ?? "—"}</td><td className="p-3">{o.glucose ?? "—"}</td><td className="p-3">{o.source ?? "—"}</td></tr>)}</tbody></table></div>
    {!observations.length && <p className="muted">No observations recorded.</p>}
    {patient && <section className="border rounded-xl p-4 space-y-4"><div className="flex justify-between"><h3 className="font-bold text-lg">{patient.name} — Patient details</h3><button className="btn secondary" onClick={() => setSelected(null)}>Close</button></div><p>Age: {patient.age} · Gender: {patient.gender}</p><p className="text-xs break-all">Patient ID: {patient.id}</p><h3 className="font-bold">Observation history</h3>{observations.filter(o => o.patientId === selected).map(o => <article key={o.id} className="border rounded-lg p-4 space-y-3"><h4 className="font-semibold">{new Date(o.recordedAt).toLocaleString()} · {o.source ?? "Unknown source"}</h4>{groups.map(([heading,fields]) => <div key={heading}><h5 className="font-semibold mb-2">{heading}</h5><dl className="grid sm:grid-cols-2 gap-2">{fields.map(([key,label]) => {const v=o[key]; return <div key={key} className="bg-slate-50 rounded p-2 break-words"><dt className="muted text-xs">{label}</dt><dd className="whitespace-pre-wrap">{typeof v === "boolean" ? (v ? "Yes" : "No") : v ?? "Not recorded"}</dd></div>;})}</dl></div>)}</article>)}</section>}
  </div>;
}
