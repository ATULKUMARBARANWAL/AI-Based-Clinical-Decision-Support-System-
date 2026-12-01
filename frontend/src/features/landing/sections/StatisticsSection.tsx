import SectionLayout from "@/shared/SectionLayout";
import type { Stat } from "../types/landing.types";
export default function StatisticsSection({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-[#102d56] text-white py-12">
      <SectionLayout>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <h2 className="text-xl font-semibold">
            CarePulse in numbers
          </h2>

          <span className="text-xs text-blue-200">
            Illustrative figures — not actual service outcomes
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
          {stats.map((stat) => <div
            key={stat.label}
            className="border-l border-blue-400/40 pl-4"
          >
            <p className="text-3xl font-bold">
              {stat.value}
            </p>

            <p className="mt-2 text-sm text-blue-100">
              {stat.label}
            </p>
          </div>)}
        </div>
      </SectionLayout>
    </section>
  );
}
