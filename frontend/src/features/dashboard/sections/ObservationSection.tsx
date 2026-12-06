import ObservationForm from "../components/ObservationForm";
import ObservationList from "../components/ObservationList";
import type { ClinicalPatient, Observation, ObservationInput } from "../types/clinical.types";
export default function ObservationSection(p: { patients: ClinicalPatient[]; observations: Observation[]; initialPatientId: string; busy: boolean; loading: boolean; error: string; message: string; onSave: (data: ObservationInput) => Promise<boolean> }) {
  return <section className="space-y-5">{p.error && <p role="alert" className="text-red-700">{p.error}</p>}{p.message && <p role="status" className="text-green-700">{p.message}</p>}{p.loading ? <p>Loading observations...</p> : <><ObservationForm patients={p.patients} initialPatientId={p.initialPatientId} busy={p.busy} onSave={p.onSave} /><ObservationList observations={p.observations} /></>}</section>;
}
