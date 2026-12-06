"use client";
import { useState } from 'react';
import type { Intake, Patient } from "@/features/dashboard/types/portal.types";
const groups: {
  title: string;
  fields: {
    key: keyof Intake;
    label: string;
    type?: string;
    required?: boolean;
  }[];
}[] = [
    {
      title: 'Patient details',
      fields: [
        {
          key: 'name',
          label: 'Full name',
          required: true
        },
        {
          key: 'age',
          label: 'Age (years)',
          type: 'number',
          required: true
        },
        {
          key: 'gender',
          label: 'Gender'
        },
        {
          key: 'contact',
          label: 'Contact (optional)'
        }
      ]
    },
    {
      title: 'Symptoms',
      fields: [
        {
          key: 'symptoms',
          label: 'Describe symptoms',
          type: 'textarea',
          required: true
        },
        {
          key: 'duration',
          label: 'Duration',
          required: true
        },
        {
          key: 'severity',
          label: 'Reported severity'
        }
      ]
    },
    {
      title: 'Vital signs',
      fields: [
        {
          key: 'temperature',
          label: 'Temperature (°C)',
          type: 'number'
        },
        {
          key: 'systolic',
          label: 'Systolic BP (mmHg)',
          type: 'number'
        },
        {
          key: 'diastolic',
          label: 'Diastolic BP (mmHg)',
          type: 'number'
        },
        {
          key: 'heartRate',
          label: 'Heart rate (bpm)',
          type: 'number'
        },
        {
          key: 'oxygen',
          label: 'Oxygen saturation (%)',
          type: 'number'
        },
        {
          key: 'weight',
          label: 'Weight (kg)',
          type: 'number'
        }
      ]
    },
    {
      title: 'Medical history',
      fields: [
        {
          key: 'history',
          label: 'Existing conditions / history',
          type: 'textarea'
        },
        {
          key: 'allergies',
          label: 'Allergies',
          type: 'textarea'
        },
        {
          key: 'medications',
          label: 'Current medications',
          type: 'textarea'
        },
        {
          key: 'labs',
          label: 'Lab findings',
          type: 'textarea'
        }
      ]
    }
  ];
export default function AssessmentForm({ data, onChange, onSubmit, patients, patientMode }: {
  data: Intake;
  onChange: (d: Intake) => void;
  onSubmit: () => void;
  patients: Patient[];
  patientMode: boolean;
}) {
  const [step, setStep] = useState(0);

  const [consent, setConsent] = useState(false);

  return <form
    className="panel max-w-4xl"
    onSubmit={e => {
      e.preventDefault();
      if (step < 4)
        setStep(step + 1);
      else if (consent)
        onSubmit();
    }}
  >
    <div className="flex gap-2 mb-6">
      {[
        0,
        1,
        2,
        3,
        4
      ].map(i => <div
        key={i}
        className={'h-2 flex-1 rounded ' + (i <= step ? 'bg-blue-600' : 'bg-blue-100')}
      />)}
    </div>

    <p className="muted text-sm">Step
      {step + 1}
      of 5
    </p>

    <h2 className="text-2xl font-bold mb-5">
      {groups[step]?.title || 'Review information'}
    </h2>

    {step === 0 && !patientMode && <label className="block mb-5">Existing patient
      <select
        className="field"
        required
        value={data.patientId}
        onChange={e => {
          const p = patients.find(p => p.id === e.target.value);
          onChange({
            ...data,
            patientId: p?.id || '',
            name: p?.name || '',
            age: p?.age || '',
            gender: p?.gender || '',
            contact: p?.contact || ''
          });
        }}
      >
        <option value="">Select assigned patient
        </option>

        {patients.filter(p => p.active).map(p => <option
          key={p.id}
          value={p.id}
        >
          {p.name}
        </option>)}
      </select>
    </label>}

    {step < 4 ? <div className="grid sm:grid-cols-2 gap-5">
      {groups[step].fields.map(f => <label
        key={f.key}
        className={f.type === 'textarea' ? 'sm:col-span-2' : ''}
      >
        {f.label}

        {f.type === 'textarea' ? <textarea
          className="field"
          rows={3}
          required={f.required}
          readOnly={!patientMode && ["name", "age", "gender"].includes(f.key)}
          value={data[f.key]}
          onChange={e => onChange({
            ...data,
            [f.key]: e.target.value
          })}
        /> : <input
          className="field"
          type={f.type || 'text'}
          step={f.key === 'age' ? 1 : 'any'}
          min={f.type === 'number' ? 0 : undefined}
          max={f.key === 'age' ? 130 : f.key === 'oxygen' ? 100 : undefined}
          required={f.required}
          readOnly={!patientMode && ["name", "age", "gender"].includes(f.key)}
          value={data[f.key]}
          onChange={e => onChange({
            ...data,
            [f.key]: e.target.value
          })}
        />}
      </label>)}
    </div> : <>
      <dl className="grid sm:grid-cols-2 gap-3">
        {groups.flatMap(g => g.fields).map(f => <div
          key={f.key}
          className="bg-slate-50 p-3 rounded"
        >
          <dt className="muted text-xs">
            {f.label}
          </dt>

          <dd className="whitespace-pre-wrap break-words">
            {data[f.key] || 'Not provided'}
          </dd>
        </div>)}
      </dl>

      <label className="flex gap-2 mt-5">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={e => setConsent(e.target.checked)}
        />
        I confirm this is fictional demo information and authorised for this demonstration.
      </label>
    </>}

    <div className="flex justify-between mt-8">
      <button
        type="button"
        className="btn secondary"
        disabled={!step}
        onClick={() => setStep(step - 1)}
      >Back
      </button>

      <button
        className="btn"
        type="submit"
      >
        {step < 4 ? 'Continue' : patientMode ? 'Submit to doctor' : 'Save assessment'}
      </button>
    </div>
  </form>;
}
