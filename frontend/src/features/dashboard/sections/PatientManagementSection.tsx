import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";
import type { ClinicalPatient, ClinicalDoctor, Assignment, PatientInput } from "../types/clinical.types";
export default function PatientManagementSection(p: { patients: ClinicalPatient[]; doctors: ClinicalDoctor[]; assignments: Assignment[]; busy: boolean; loading: boolean; error: string; message: string; onCreate: (data: PatientInput) => Promise<boolean>; onAssign: (patientId: string, doctorId: string) => Promise<void> }) {
  return <section className="space-y-5">
    {p.error && <p role="alert" className="text-red-700">{p.error}</p>}{p.message && <p role="status" className="text-green-700">{p.message}</p>}
    <PatientForm busy={p.busy} onCreate={p.onCreate} />
    {p.loading ? <p>Loading patients...</p> : <PatientList patients={p.patients} doctors={p.doctors} assignments={p.assignments} onAssign={p.onAssign} />}
  </section>;
}
