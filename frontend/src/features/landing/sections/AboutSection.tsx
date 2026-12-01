import {
  Stethoscope,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
export default function AboutSection({ principles }: { principles: string[][] }) {
  return (
    <section
      id="about"
      className="scroll-mt-24"
    >
      <SectionLayout className="scroll-mt-24 py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div className="rounded-[32px] bg-blue-50 p-8 sm:p-12">
          <Stethoscope
            size={70}
            className="text-blue-700"
          />

          <p className="mt-10 text-4xl font-bold text-[#102d56]">People first.
            <br />
            Technology second.
          </p>

          <p className="mt-5 text-slate-600">
            Our vision is to make health information easier to understand and clinical decisions better informed.
          </p>

          <div className="mt-8 rounded-2xl bg-white border border-blue-100 p-5">
            <b className="text-3xl text-blue-700">
              8 years
            </b>

            <p className="text-sm muted mt-1">
              Illustrative experience in the proposed company profile; not a verified operating history.
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow">
            About CarePulse
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-4 text-[#102d56]">
            Making healthcare more connected.
          </h2>

          <p className="mt-6 text-slate-600 leading-8">
            CarePulse is a UK-focused digital healthcare concept designed to bring patients and clinicians closer together. Our goal is to reduce fragmented information and give care teams a clearer view of each patient's needs.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {principles.map(([t, d]) => <div
              key={t}
              className="border-l-2 border-blue-600 pl-4"
            >
              <h3 className="font-bold text-lg">
                {t}
              </h3>

              <p className="text-sm muted mt-2 leading-6">
                {d}
              </p>
            </div>)}
          </div>
        </div>
      </SectionLayout>
    </section>
  );
}
