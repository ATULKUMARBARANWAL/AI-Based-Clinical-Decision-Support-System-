import { load, save } from "@/lib/storage";
import type { Session } from "@/features/auth/types/login.types";
export const getSession = () => load<Session | null>("session", null);
export function setSession(session: Session | null) {
  if (session)
    save("session", session);
  else
    localStorage.removeItem("cdss:session");

  window.dispatchEvent(new Event("carepulse-session"));
}
export type RegisteredPatient = {
  name: string;
  email: string;
  patientId: string;
  salt: string;
  hash: string;
};
export async function passwordHash(password: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);

  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: new TextEncoder().encode(salt),
    iterations: 100000,
    hash: "SHA-256"
  }, key, 256);

  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
