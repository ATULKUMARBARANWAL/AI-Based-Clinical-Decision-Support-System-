import { api } from "./api";

import type {
  Role,
  Session,
} from "../types/login.types";

export async function signIn(
  email: string,
  password: string,
  selectedRole: Role,
): Promise<Session> {
  const body = await api(
    process.env.NEXT_PUBLIC_LOGIN_PATH ||
      "/auth/login",
    {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    },
    false,
  );

  const data = body?.data ?? body;

  const user = data?.user ?? data;

  const rawRole = String(user?.role ?? "")
    .toLowerCase()
    .replace(/[ _-]/g, "");

  const role =
    rawRole === "superadmin" || rawRole === "admin"
      ? "admin"
      : rawRole === "doctor"
        ? "doctor"
        : null;

  if (!role || role !== selectedRole) {
    await api(
      "/auth/logout",
      { method: "POST" },
      false,
    );

    throw new Error(
      "Incorrect account role.",
    );
  }

  return {
    role,
    name: user.name || email,
    email: user.email || email,
  };
}