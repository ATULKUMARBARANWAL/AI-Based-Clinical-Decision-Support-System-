import type { Role } from "@/features/auth/types/login.types";
import type { Activity } from "../container/OverviewContainer";
import type { Observation } from "../types/clinical.types";
import ObservationList from "../components/ObservationList";
export default function OverviewSection({role,activityOnly,stats,observations,activity,error,loading}: {role:Role;activityOnly:boolean;stats:[string,number][];observations:Observation[];activity:Activity[];error:string;loading:boolean}) {
  if(loading) return <p>Loading dashboard...</p>;
  if(error) return <p role="alert" className="text-red-700">{error}</p>;
  return <section className="space-y-5">{!activityOnly && <div className="grid sm:grid-cols-3 gap-4">{stats.map(([label,value]) => <div className="panel" key={label}><p className="muted">{label}</p><p className="text-4xl font-bold text-blue-700 mt-3">{value}</p></div>)}</div>}
    {role === "admin" && <div className="panel"><h2 className="font-bold text-xl">{activityOnly ? "Workspace activity" : "Recent activity"}</h2><p className="muted text-sm mb-3">Activity derived from current backend records, not an audit log.</p>{(activityOnly ? activity : activity.slice(0,10)).map(a => <div key={a.id} className="border-b py-3 flex flex-wrap justify-between gap-2"><span>{a.label}</span><span className="muted text-sm">{a.date ? new Date(a.date).toLocaleString() : "Date unavailable"}</span></div>)}{!activity.length && <p>No activity yet.</p>}</div>}
    {!activityOnly && <ObservationList observations={observations} title="Recent observations"/>}
  </section>;
}
