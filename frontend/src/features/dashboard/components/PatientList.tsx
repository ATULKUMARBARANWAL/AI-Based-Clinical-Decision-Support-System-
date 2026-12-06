import type { ClinicalPatient, ClinicalDoctor, Assignment } from "../types/clinical.types";
export default function PatientList({ patients, doctors = [], assignments = [], onAssign, onObserve }: { patients: ClinicalPatient[]; doctors?: ClinicalDoctor[]; assignments?: Assignment[]; onAssign?: (patientId: string, doctorId: string) => Promise<void>; onObserve?: (id: string) => void }) {
  return <div className="panel overflow-x-auto"><h2 className="text-xl font-bold mb-4">{onAssign ? "Registered Patients" : "Assigned Patients"} ({patients.length})</h2>
    <table className="w-full text-left text-sm"><thead className="bg-blue-50"><tr>{["Name", "Age", "Gender", "Patient ID", "Action"].map(x => <th className="p-3" key={x}>{x}</th>)}</tr></thead><tbody>
    {patients.map(p => <tr key={p.id} className="border-b"><td className="p-3">{p.name}</td><td className="p-3">{p.age}</td><td className="p-3">{p.gender}</td><td className="p-3 break-all">{p.id}</td><td className="p-3">
      {onAssign && <><p className="text-xs mb-2">Assigned: {assignments.filter(a => a.patientId === p.id).map(a => a.doctor?.name ?? a.doctorId).join(", ") || "None"}</p><form className="flex gap-2" onSubmit={async e => { e.preventDefault(); const form = e.currentTarget; const id = String(new FormData(form).get("doctorId") || ""); if (id) await onAssign(p.id, id); }}><select className="field" name="doctorId" required defaultValue=""><option value="">Select doctor</option>{doctors.filter(d => d.isActive && !assignments.some(a => a.patientId === p.id && a.doctorId === d.id)).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><button className="btn" type="submit">Assign</button></form></>}
      {onObserve && <button className="btn secondary" onClick={() => onObserve(p.id)}>Add observation</button>}
    </td></tr>)}
    </tbody></table>{!patients.length && <p className="muted py-5">No patients found.</p>}</div>;
}
