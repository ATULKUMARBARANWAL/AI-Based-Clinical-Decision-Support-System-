import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  ClipboardList,
  FileCheck,
  Activity,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
import type { Service } from "../types/landing.types";
const icons = {
  records: ClipboardList,
  assessment: Stethoscope,
  monitoring: Activity,
  reports: FileCheck,
  review: ShieldCheck,
  access: UserRound,
};
export default function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#f5f8fc] py-24"
    >
      <SectionLayout>
        <p className="eyebrow">
          Our services
        </p>

        <h2 className="mt-4 text-4xl font-bold text-[#102d56]">
          Supporting every step of your care
        </h2>

        <p className="mt-4 muted max-w-2xl">
          Practical digital tools for patients and healthcare professionals, from the first health update to a reviewed clinical report.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => {
            const Icon = icons[service.icon];

            return <article
              key={service.title}
              className="rounded-3xl border border-blue-100 bg-white p-8 hover:-translate-y-1 hover:shadow-lg transition"
            >
              <span className="inline-flex p-4 bg-blue-50 rounded-2xl text-blue-700">
                <Icon size={28} />
              </span>

              <h3 className="mt-6 text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-3 leading-7 muted">
                {service.description}
              </p>

              <Link
                href="/auth/login"
                className="inline-flex mt-6 gap-2 items-center text-sm font-semibold text-blue-700"
              >Access portal
                <ArrowRight size={16} />
              </Link>
            </article>;
          })}
        </div>
      </SectionLayout>
    </section>
  );
}
