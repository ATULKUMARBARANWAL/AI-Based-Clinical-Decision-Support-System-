"use client";
import { useState, type FormEvent } from "react";
export type SignupData = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};
export default function SignupForm({ onSubmit, error, busy }: {
  onSubmit: (d: SignupData) => void;
  error: string;
  busy: boolean;
}) {
  const [data, setData] = useState<SignupData>({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const [show, setShow] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(data);
  }

  return <form
    className="space-y-4"
    onSubmit={submit}
  >

    <label className="block">Full name
      <input
        className="field"
        required
        autoComplete="name"
        value={data.name}
        onChange={e => setData({
          ...data,
          name: e.target.value
        })}
      />
    </label>

    <label className="block">Email
      <input
        className="field"
        required
        type="email"
        autoComplete="email"
        value={data.email}
        onChange={e => setData({
          ...data,
          email: e.target.value
        })}
      />
    </label>

    <label className="block">Password
      <input
        className="field"
        required
        minLength={8}
        type={show ? 'text' : 'password'}
        autoComplete="new-password"
        value={data.password}
        onChange={e => setData({
          ...data,
          password: e.target.value
        })}
      />
    </label>

    <label className="block">Confirm password
      <input
        className="field"
        required
        type={show ? 'text' : 'password'}
        autoComplete="new-password"
        value={data.confirm}
        onChange={e => setData({
          ...data,
          confirm: e.target.value
        })}
      />
    </label>

    <button
      type="button"
      className="text-blue-700 text-sm"
      onClick={() => setShow(!show)}
    >
      {show ? 'Hide' : 'Show'}
      passwords
    </button>

    <label className="flex gap-2 text-sm">
      <input
        type="checkbox"
        required
      />
      I understand this is a demo and will use fictional information only.
    </label>

    {error && <p
      role="alert"
      className="text-red-700"
    >
      {error}
    </p>}

    <button
      className="btn w-full"
      disabled={busy}
    >
      {busy ? 'Creating account…' : 'Create patient account'}
    </button>
  </form>;
}
