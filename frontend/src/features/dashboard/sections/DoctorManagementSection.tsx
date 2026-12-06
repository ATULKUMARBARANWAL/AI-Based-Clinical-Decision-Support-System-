import DoctorForm from "../components/DoctorForm";
import DoctorList from "../components/DoctorList";

import type { Doctor } from "../container/DoctorManagementContainer";

interface DoctorManagementSectionProps {
  doctors: Doctor[];
  loading: boolean;
  busy: boolean;
  error: string;
  message: string;

  onCreate: (data: {
    name: string;
    email: string;
    password: string;
  }) => Promise<boolean>;
}

export default function DoctorManagementSection({
  doctors,
  loading,
  busy,
  error,
  message,
  onCreate,
}: DoctorManagementSectionProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">
          Doctor Management
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Create and manage doctor accounts.
        </p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="rounded-xl border bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">
          Add Doctor
        </h3>

        <DoctorForm
          busy={busy}
          onCreate={onCreate}
        />
      </div>

      <div className="rounded-xl border bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            Registered Doctors
          </h3>

          <span className="text-sm text-gray-500">
            Total: {doctors.length}
          </span>
        </div>

        <DoctorList
          doctors={doctors}
          loading={loading}
        />
      </div>
    </section>
  );
}