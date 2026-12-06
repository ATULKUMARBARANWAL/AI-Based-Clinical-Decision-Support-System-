"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthIntroSection from "../section/AuthIntroSection";
import LoginSection from "../section/LoginSection";
import type { Role } from "@/features/auth/types/login.types";
import { signIn } from "../services/auth.service";
import { roleNames } from "@/features/auth/types/role.constants";
import { setSession } from "../services/session";
export default function LoginContainer() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("doctor");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  async function login() {
    setError("");

    setBusy(true);

    try {
      const session = await signIn(email.trim().toLowerCase(), password, role);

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
