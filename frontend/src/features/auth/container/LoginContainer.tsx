"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthIntroSection from "../section/AuthIntroSection";
import LoginSection from "../section/LoginSection";
import type { Role, Session } from "@/features/auth/types/login.types";
import { load } from "@/lib/storage";
import { roleNames } from "@/features/auth/types/role.constants";
import { passwordHash, setSession, type RegisteredPatient } from "../services/session";
export default function LoginContainer() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("patient");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  async function login() {
    setError("");

    setBusy(true);

    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true")
        throw new Error("Connect the authentication backend first.");

      const address = email.trim().toLowerCase();

      let session: Session | undefined;

      const registered = role === 'patient' ? load<RegisteredPatient[]>("registered", []).find(a => a.email === address) : undefined;

      if (registered) {
        if (await passwordHash(password, registered.salt) !== registered.hash)
          throw new Error("Invalid credentials.");

        session = {
          role,
          name: registered.name,
          email: address,
          patientId: registered.patientId
        };
      }
      else {
        const response = await fetch("/api/demo-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role,
            email: address,
            password
          })
        });

        if (!response.ok)
          throw new Error("Credentials do not match the selected role.");

        session = await response.json() as Session;
      }

      setSession(session);

      router.push('/dashboard/' + session.role);
    }
    catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in.");
    }
    finally {
      setBusy(false);
    }
  }

  return (<main className="min-h-screen grid lg:grid-cols-2">
    <AuthIntroSection />
    <LoginSection
      roleNames={roleNames}
      role={role}
      email={email}
      password={password}
      error={error}
      busy={busy}
      onRole={r => {
        setRole(r);
        setError("");
      }}
      onEmail={setEmail}
      onPassword={setPassword}
      onSubmit={login}
    />
  </main>);
}
