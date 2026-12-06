import type { RecordData } from "../services/workspace.service";
export default function WorkspaceDetails({ data }: { data: unknown }) {
  if (data == null) return <span className="muted">Not recorded</span>;
  if (Array.isArray(data)) return <div className="space-y-2">{data.length ? data.map((v,i) => <div key={i} className="border rounded p-2"><WorkspaceDetails data={v}/></div>) : "None"}</div>;
  if (typeof data === "object") return <dl className="space-y-2">{Object.entries(data as RecordData).filter(([k]) => !/password|token/i.test(k)).map(([k,v]) => <div key={k} className="border-b border-slate-100 pb-2"><dt className="font-medium capitalize">{k.replace(/_/g," ").replace(/([a-z])([A-Z])/g,"$1 $2")}</dt><dd className="text-sm break-words"><WorkspaceDetails data={v}/></dd></div>)}</dl>;
  return <span>{typeof data === "boolean" ? (data ? "Yes" : "No") : String(data)}</span>;
}
