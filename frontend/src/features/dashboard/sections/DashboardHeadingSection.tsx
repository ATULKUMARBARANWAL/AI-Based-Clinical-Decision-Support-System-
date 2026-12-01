import { Plus } from "lucide-react";
import type { PortalProps } from "../types/portal.types";

export default function DashboardHeadingSection(p: Pick<PortalProps, "tab" | "role" | "session" | "start">) {
  const { tab, role } = p;
  const admin = role === "admin";
  const patient = role === "patient";
  return (<div className="flex flex-wrap gap-4 items-center justify-between mb-7">
    <div>
      <h1 className="text-3xl font-bold">
        {tab === 'Overview' ? 'Welcome, ' + p.session.name : tab}
      </h1>

      <p className="muted mt-2">
        {patient ? 'Manage your health information.' : admin ? 'Manage the clinical workspace.' : 'Manage patients and clinical assessments.'}
      </p>
    </div>

    {!admin && <button
      className="btn"
      onClick={() => p.start()}
    >
      <Plus size={18} />

      {patient ? 'Submit health details' : 'New assessment'}
    </button>}
  </div>
  );
}
