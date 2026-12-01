'use client';
import { useState } from 'react';
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return <form
    className="rounded-3xl bg-white p-7 text-slate-900 grid gap-4"
    onSubmit={e => {
      e.preventDefault();
      setSent(true);
    }}
  >
    <h3 className="text-2xl font-bold">Send an enquiry
    </h3>

    <p className="text-sm muted">Demo only. Please do not enter personal or medical information.
    </p>

    <label>Name (fictional)
      <input
        className="field"
        required
        placeholder="Demo Name"
        onChange={() => setSent(false)}
      />
    </label>

    <label>Email (fictional)
      <input
        className="field"
        required
        type="email"
        placeholder="name@example.com"
        onChange={() => setSent(false)}
      />
    </label>

    <label>Topic
      <select className="field">
        <option>Patient portal
        </option>

        <option>Clinician access
        </option>

        <option>General enquiry
        </option>
      </select>
    </label>

    <label>Message
      <textarea
        className="field"
        required
        rows={3}
        onChange={() => setSent(false)}
      />
    </label>

    <button
      className="btn"
      type="submit"
    >Preview enquiry
    </button>

    {sent && <p
      role="status"
      className="text-sm text-blue-800"
    >Form validated. No message was sent; contact service is not connected.
    </p>}
  </form>;
}
