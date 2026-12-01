import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
export default function CareJourneySection({ steps }: { steps: string[][] }) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24"
    >
      <SectionLayout className="scroll-mt-24 py-24">
        <p className="eyebrow text-center">
          Your care journey
        </p>

        <h2 className="text-4xl font-bold text-center mt-4">
          Simple from the start.
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {steps.map(([n, t, d]) => <article
            className="border-t-2 border-blue-600 pt-6"
            key={n}
          >
            <span className="text-4xl font-bold text-blue-200">
              {n}
            </span>

            <h3 className="text-xl font-bold mt-4">
              {t}
            </h3>

            <p className="muted mt-3 leading-7">
              {d}
            </p>
          </article>)}
        </div>

        <div className="mt-12 rounded-3xl bg-blue-50 p-8 flex flex-wrap gap-6 items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">
              For healthcare professionals
            </h3>

            <p className="muted mt-2">
              Manage patient assessments, review clinical information and document your decisions.
            </p>
          </div>

          <Link
            className="btn"
            href="/auth/login"
          >Clinician portal
            <ArrowRight size={18} />
          </Link>
        </div>
      </SectionLayout>
    </section>
  );
}
