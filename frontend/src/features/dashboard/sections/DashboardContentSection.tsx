import ClinicalWorkspaceContainer from "../container/ClinicalWorkspaceContainer";
import OverviewContainer from "../container/OverviewContainer";
import PatientManagementContainer from "../container/PatientManagementContainer";
import ObservationContainer from "../container/ObservationContainer";
import DoctorManagementContainer from "../container/DoctorManagementContainer";
import { Search } from "lucide-react";
import CaseReview from "../components/CaseReview";
import type { PortalProps } from "../types/portal.types";

export default function DashboardContentSection(p: PortalProps & { filtered: PortalProps["cases"]; statistics: [string, number][]; refreshPatients: () => void }) {
  const { role, tab, people, filtered, statistics } = p;
  const admin = role === "admin";
  return (<>
    {['Monitoring Plans','Alerts','AI Workflow','Human Review','Reports','Patient details'].includes(tab) ? <ClinicalWorkspaceContainer key={tab+p.data.patientId} tab={tab} admin={admin} patientId={tab==='Patient details'?p.data.patientId:undefined}/> : tab === 'Overview' || tab === 'Activity' ? <OverviewContainer key={tab} role={role} activityOnly={tab === 'Activity'} /> : tab === 'Patients' && admin ? <PatientManagementContainer onChanged={p.refreshPatients} /> : tab === 'Observations' && !admin ? <ObservationContainer key={p.data.patientId} initialPatientId={p.data.patientId} /> : tab === 'Case details' && p.item && !admin ? <CaseReview
      key={p.item.id}
      item={p.item}
      onAnalyse={p.analyse}
      onPublish={p.publish}
      patientMode={false}
    /> : tab === 'Patients' ? <div className="panel">
      <input
        className="field mb-4"
        placeholder="Search patients"
        value={p.query}
        onChange={e => p.setQuery(e.target.value)}
      />

      {people.filter(x => x.name.toLowerCase().includes(p.query.toLowerCase())).map(x => <div
        key={x.id}
        className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-100 py-4"
      >
        <div>
          <b>
            <button className="text-blue-700" onClick={()=>{p.start(x);p.setTab("Patient details");}}>{x.name}</button>
          </b>

          <p className="muted text-sm">Age
            {x.age}
            ·
            {x.active ? 'Active' : 'Inactive'}
          </p>
        </div>

        <button
          className="btn secondary"
          disabled={!admin && !x.active}
          onClick={() => { p.start(x); p.setTab('Observations'); }}
        >
          Add observation
        </button>
      </div>)}
    </div> : tab === 'Doctors' && admin ? <DoctorManagementContainer /> : <>
      {tab === 'Overview' && <div className="grid sm:grid-cols-3 gap-4 mb-7">
        {statistics.map(([label, value]) => <div
          className="panel"
          key={label}
        >
          <p className="muted">
            {label}
          </p>

          <p className="text-4xl font-bold text-blue-700 mt-3">
            {value}
          </p>
        </div>)}
      </div>}

      <div className="panel">
        <h2 className="font-bold text-xl">
          Reviewed reports
        </h2>

        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute top-3 left-3 muted"
          />

          <input
            className="field pl-10"
            placeholder="Search reports"
            value={p.query}
            onChange={e => p.setQuery(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-sm">
            <thead className="bg-blue-50">
              <tr>
                {[
                  'Patient',
                  'Submitted',
                  'Status',
                  ...(!admin ? ['Action'] : [])
                ].map(h => <th
                  key={h}
                  className="p-3"
                >
                  {h}
                </th>)}
              </tr>
            </thead>

            <tbody>
              {filtered.map(c => <tr
                key={c.id}
                className="border-b border-slate-100"
              >
                <td className="p-3 font-medium">
                  {c.data.name}
                </td>

                <td className="p-3">
                  {new Date(c.created).toLocaleDateString('en-GB', { timeZone: 'Europe/London' })}
                </td>

                <td className="p-3">
                  <span className="tag">
                    {c.status}
                  </span>
                </td>

                {!admin && <td className="p-3">
                  <button
                    className="text-blue-700 font-semibold"
                    onClick={() => p.open(c.id)}
                  >View
                  </button>
                </td>}
              </tr>)}
            </tbody>
          </table>

          {!filtered.length && <p className="muted text-center py-12">No reviewed reports to display.
          </p>}
        </div>
      </div>
    </>}
  </>);
}
