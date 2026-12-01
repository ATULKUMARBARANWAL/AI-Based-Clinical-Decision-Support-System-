"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthIntroSection from "../section/AuthIntroSection";
import SignupSection from "../section/SignupSection";
import type { SignupData } from "../components/SignupForm";
import { load, save } from "@/lib/storage";
import { patients } from "@/features/dashboard/services/patient.seed";
import { passwordHash, type RegisteredPatient } from "../services/session";
export default function SignupContainer() {
  const router = useRouter();

  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  async function register(d: SignupData) {
    setError("");

    setBusy(true);

    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true")
        throw new Error("Connect the registration backend first.");

      const name = d.name.trim(), email = d.email.trim().toLowerCase();

      if (!name || d.password.length < 8 || d.password !== d.confirm)
        throw new Error("Enter a name and matching passwords of at least 8 characters.");

      const check = await fetch('/api/demo-login/reserved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!check.ok)
        throw new Error("Unable to verify email availability.");

      if ((await check.json()).reserved)
        throw new Error("This email is already registered.");

      const salt = crypto.randomUUID(), hash = await passwordHash(d.password, salt), patientId = crypto.randomUUID();

      const accounts = load<RegisteredPatient[]>("registered", []);

      if (accounts.some(a => a.email === email))
        throw new Error("This email is already registered.");

      save("patients", [...load("patients", patients), {
        id: patientId,
        name,
        age: "",
        gender: "",
        contact: "",
        active: true
      }]);

      save("registered", [...accounts, {
        name,
        email,
        patientId,
        salt,
        hash
      }]);

      router.push('/auth/login');
    }
    catch (e) {
      setError(e instanceof Error ? e.message : "Unable to register.");
    }
    finally {
      setBusy(false);
    }
  }

  return (<main className="min-h-screen grid lg:grid-cols-2">
    <AuthIntroSection />
    <SignupSection
      onSubmit={register}
      error={error}
      busy={busy}
    />
  </main>);
}
