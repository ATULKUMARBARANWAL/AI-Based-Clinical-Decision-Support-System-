"use client";
import { useState } from "react";
import type { Role } from "../types/login.types";
export type Props = {
  role: Role;
  roleNames: Record<Role, string>;
  email: string;
  password: string;
  error: string;
  busy: boolean;
  onRole: (r: Role) => void;
  onEmail: (s: string) => void;
  onPassword: (s: string) => void;
  onSubmit: () => void;
};
export default function LoginForm(p: Props) {
  const [show, setShow] = useState(false);

  return (<form
    className="space-y-5"
    onSubmit={e => {
      e.preventDefault();
      p.onSubmit();
    }}
  >

    <label className="block">Login type
      <select
        className="field"
        value={p.role}
        onChange={e => p.onRole(e.target.value as Role)}
      >

        {Object.entries(p.roleNames).map(([r, n]) => <option
          key={r}
          value={r}
        >
          {n}
        </option>)}
      </select>
    </label>

    <label className="block">Email
      <input
        className="field"
        type="email"
        autoComplete="email"
        required
        value={p.email}
        onChange={e => p.onEmail(e.target.value)}
      />
    </label>

    <label className="block">Password
      <input
        className="field"
        type={show ? 'text' : 'password'}
        autoComplete="current-password"
        required
        value={p.password}
        onChange={e => p.onPassword(e.target.value)}
      />
    </label>

    <button
      type="button"
      className="text-blue-700 text-sm"
      onClick={() => setShow(!show)}
    >
      {show ? 'Hide' : 'Show'}
      password
    </button>

    {p.error && <p
      role="alert"
      className="text-red-700"
    >
      {p.error}
    </p>}

    <button
      disabled={p.busy}
      className="btn w-full"
    >
      {p.busy ? 'Signing in…' : 'Sign in'}
    </button>
  </form>);
}
