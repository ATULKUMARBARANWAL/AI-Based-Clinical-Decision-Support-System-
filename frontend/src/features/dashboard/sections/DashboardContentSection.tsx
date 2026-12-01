import { Search } from "lucide-react";
import AssessmentForm from "../components/AssessmentForm";
import CaseReview from "../components/CaseReview";
import type { PortalProps } from "../types/portal.types";

export default function DashboardContentSection(p: PortalProps & { filtered: PortalProps["cases"]; statistics: [string, number][]; doctorName: string }) {
  const { role, tab, people, filtered, statistics } = p;
  const admin = role === "admin";
  const patient = role === "patient";
  return (<>
    {tab === 'New assessment' && !admin ? <AssessmentForm
      data={p.data}
      onChange={p.setData}
      onSubmit={p.submit}
      patients={people}
      patientMode={patient}
    /> : tab === 'Case details' && p.item && !admin ? <CaseReview
      key={p.item.id}
      item={p.item}
      onAnalyse={p.analyse}
      onPublish={p.publish}
      patientMode={patient}
    /> : tab === 'Patients' && !patient ? <div className="panel">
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
            {x.name}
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
          onClick={() => admin ? p.toggle(x.id) : p.start(x)}
        >
          {admin ? (x.active ? 'Deactivate' : 'Activate') : 'New assessment'}
        </button>
      </div>)}
    </div> : tab === 'Doctors' && admin ? <div className="panel">
      <h2 className="font-bold">
        {p.doctorName}
      </h2>

      <p className="muted">Demo account
      </p>

      <p className="mt-3 text-sm">Doctor account creation requires backend integration.
      </p>
    </div> : <>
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
          {tab === 'Activity' ? 'Assessment activity' : tab === 'Reports' ? 'Reviewed reports' : 'Recent assessments'}
        </h2>

        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute top-3 left-3 muted"
          />

          <input
            className="field pl-10"
            placeholder="Search assessments"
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

          {!filtered.length && <p className="muted text-center py-12">No assessments to display.
          </p>}
        </div>
      </div>
    </>}
  </>);
}
