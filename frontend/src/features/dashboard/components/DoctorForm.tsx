"use client";
import { useState } from "react";
export default function DoctorForm({ busy, onCreate }: { busy: boolean; onCreate: (data: { name: string; email: string; password: string }) => Promise<boolean> }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return <form className="space-y-5" onSubmit={async e => {
    e.preventDefault();
    if (busy) return;
    if (await onCreate({ name: name.trim(), email: email.trim().toLowerCase(), password })) {
      setName(""); setEmail(""); setPassword("");
    }
  }}>
    <label className="block">Full name<input className="field" required value={name} onChange={e => setName(e.target.value)} /></label>
    <label className="block">Email<input className="field" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label className="block">Password<input className="field" type="password" autoComplete="new-password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
    <button className="btn" disabled={busy}>{busy ? "Creating…" : "Create doctor"}</button>
  </form>;
}
