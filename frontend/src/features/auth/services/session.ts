import { load, save } from "@/lib/storage";

import type { Session } from "../types/login.types";

export function getSession(): Session | null {
  const session = load<Session | null>(
    "session",
    null,
  );

  return session &&
    (session.role === "admin" ||
      session.role === "doctor")
    ? session
    : null;
}

export function setSession(session: Session | null) {
  if (typeof window === "undefined") return;

  if (session) {
    save("session", {
      role: session.role,
      name: session.name,
      email: session.email,
    });
  } else {
    localStorage.removeItem("cdss:session");
  }

  window.dispatchEvent(
    new Event("carepulse-session"),
  );
}