import { setSession } from "./session";

const base = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5055"
).replace(/\/$/, "");

export async function api(
  path: string,
  init: RequestInit = {},
  authenticated = true,
) {
  const headers = new Headers(init.headers);

  if (!(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(base + path, {
    ...init,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    if (authenticated && response.status === 401) {
      setSession(null);
    }

    throw new Error(
      Array.isArray(body?.message)
        ? body.message.join(", ")
        : typeof body?.message === "string"
          ? body.message
          : `Request failed (${response.status})`,
    );
  }

  return body;
}