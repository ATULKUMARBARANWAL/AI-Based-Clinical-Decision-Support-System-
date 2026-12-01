"use client";
import { useState } from 'react';
import type { Case } from "@/features/dashboard/types/portal.types";
export default function CaseReview({ item, onAnalyse, onPublish, patientMode }: {
  item: Case;
  onAnalyse: () => Promise<void>;
  onPublish: (notes: string, decision: string, followUp: string) => void;
  patientMode: boolean;
}) {
  const [notes, setNotes] = useState(item.notes || '');

  const [decision, setDecision] = useState(item.decision || '');

  const [followUp, setFollowUp] = useState(item.followUp || '');

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState('');

  return <div className="space-y-5">
    <div className="panel">
      <div className="flex justify-between gap-3">
        <h2 className="text-xl font-bold">
          {item.data.name}
          ·
          {item.id.slice(0, 8)}
        </h2>

        <span className="tag">
          {item.status}
        </span>
      </div>

      <dl className="grid sm:grid-cols-3 gap-4 mt-5">
        {Object.entries(item.data).filter(([k]) => k !== 'patientId').map(([k, v]) => <div key={k}>
          <dt className="muted text-xs capitalize">
            {k}
          </dt>

          <dd className="break-words whitespace-pre-wrap">
            {v || 'Not provided'}
          </dd>
        </div>)}
      </dl>
    </div>

    {!patientMode && <div className="panel">
      <h2 className="font-bold text-xl">Clinical decision support
      </h2>

      {item.result ? <dl className="space-y-4 mt-4">
        {Object.entries(item.result).map(([k, v]) => <div key={k}>
          <dt className="font-semibold capitalize">
            {k}
          </dt>

          <dd className="muted whitespace-pre-wrap">
            {v}
          </dd>
        </div>)}
      </dl> : <p className="muted mt-3">No AI findings available. Connect the analysis service to receive clinical decision support.
      </p>}

      <button
        className="btn mt-4"
        disabled={busy || item.status === 'Reviewed'}
        onClick={async () => {
          setBusy(true);
          setError('');
          try {
            await onAnalyse();
          }
          catch (e) {
            setError(e instanceof Error ? e.message : 'Analysis unavailable');
          }
          finally {
            setBusy(false);
          }
        }}
      >
        {busy ? 'Requesting analysis…' : 'Request AI analysis'}
      </button>

      {error && <p
        role="alert"
        className="text-red-700 mt-3"
      >
        {error}
      </p>}
    </div>}

    {patientMode ? item.status === 'Reviewed' ? <div className="panel">
      <h2 className="font-bold text-xl">Doctor-reviewed report
      </h2>

      <p className="mt-4 whitespace-pre-wrap">
        {item.notes}
      </p>

      <p className="mt-3">Decision:
        {item.decision}
      </p>

      <p>Follow-up:
        {item.followUp || 'Not specified'}
      </p>
    </div> : <p className="panel muted">Your assessment is awaiting doctor review.
    </p> : <form
      className="panel space-y-4"
      onSubmit={e => {
        e.preventDefault();
        onPublish(notes, decision, followUp);
      }}
    >
      <h2 className="font-bold text-xl">Doctor review
      </h2>

      <label className="block">Clinical notes
        <textarea
          required
          className="field"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </label>

      <label className="block">Final decision
        <textarea
          required
          className="field"
          value={decision}
          onChange={e => setDecision(e.target.value)}
        />
      </label>

      <label className="block">Follow-up instructions
        <textarea
          className="field"
          value={followUp}
          onChange={e => setFollowUp(e.target.value)}
        />
      </label>

      <button className="btn">Publish reviewed report
      </button>
    </form>}
  </div>;
}
