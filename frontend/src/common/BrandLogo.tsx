import Link from "next/link";
import { Stethoscope } from "lucide-react";
export default function BrandLogo({ light = false }: {
  light?: boolean;
}) {
  return (<Link
    href="/"
    className="flex shrink-0 items-center gap-3"
  >

    <span className="flex items-center justify-center rounded-xl bg-emerald-600 p-3 text-white">

      <Stethoscope
        size={26}
        strokeWidth={2}
      />
    </span>

    <div className="flex flex-col">

      <span className={`text-2xl font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        Care
        <span className={light ? 'text-emerald-300' : 'text-emerald-600'}>Pulse
        </span>
      </span>

      <span className={`text-[9px] font-medium tracking-[2px] ${light ? 'text-slate-200' : 'text-slate-500'}`}>HEALTHCARE SOLUTIONS
      </span>
    </div>
  </Link>);
}
