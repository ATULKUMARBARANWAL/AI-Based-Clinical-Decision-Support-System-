"use client";
import { useState } from "react";
import type { PatientInput } from "../types/clinical.types";
export default function PatientForm({ busy, onCreate }: { busy: boolean; onCreate: (data: PatientInput) => Promise<boolean> }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  return <form className="panel space-y-4" onSubmit={async e => {
    e.preventDefault();
    if (!name.trim() || age === "") return;
    if (await onCreate({ name: name.trim(), age: Number(age), gender })) { setName(""); setAge(""); setGender(""); }
  }}>
    <h2 className="text-xl font-bold">Add Patient</h2>
    <div className="grid sm:grid-cols-3 gap-4">
      <label>Name<input className="field" required value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Age<input className="field" type="number" min="0" max="130" step="1" required value={age} onChange={e => setAge(e.target.value)} /></label>
      <label>Gender<select className="field" required value={gender} onChange={e => setGender(e.target.value)}><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option><option>Not specified</option></select></label>
    </div>
    <button className="btn" disabled={busy} type="submit">{busy ? "Saving..." : "Create Patient"}</button>
  </form>;
}
