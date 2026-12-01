import BrandLogo from "@/common/BrandLogo";
import type { LucideIcon } from "lucide-react";
import type { PortalProps } from "../types/portal.types";

export default function SidebarSection(p: Pick<PortalProps, "role" | "tab" | "setQuery" | "setTab"> & { nav: string[]; icons: LucideIcon[] }) {
  const { tab, role } = p;
  const admin = role === "admin";
  const patient = role === "patient";
  const { nav, icons } = p;
  return (<aside className="bg-white border-r border-blue-100 p-5 lg:sticky lg:top-0 lg:h-screen flex flex-col">
    <BrandLogo />

    <p className="muted text-xs mt-2">
      {patient ? 'Patient portal' : admin ? 'Super admin' : 'Doctor workspace'}
    </p>

    <nav className="flex flex-wrap lg:flex-col gap-2 mt-8">
      {nav.map((n, i) => {
        const Icon = icons[i];

        return <button
          key={n}
          onClick={() => {
            p.setQuery('');
            p.setTab(n);
          }}
          className={'flex items-center gap-3 text-left rounded-lg p-3 text-sm ' + (tab === n ? 'bg-blue-100 text-blue-800 font-bold' : 'text-slate-600 hover:bg-blue-50')}
        >
          <Icon size={18} />

          {n}
        </button>;
      })}
    </nav>
  </aside>);
}
