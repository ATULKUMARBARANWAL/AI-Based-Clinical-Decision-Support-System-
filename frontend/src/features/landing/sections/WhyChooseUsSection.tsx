import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
export default function WhyChooseUsSection({ benefits }: { benefits: { icon: LucideIcon; title: string; description: string }[] }) {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-24 bg-[#f5f8fc] py-24"
    >
      <SectionLayout className="grid gap-12 lg:grid-cols-[1fr_1.4fr] items-center">
        <div>
          <p className="eyebrow">
            Why choose us
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#102d56] sm:text-5xl">
            Your health. Our priority.
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            A simpler way to share health information, stay informed and support meaningful conversations with your clinician.
          </p>

          <Link
            href="/auth/login"
            className="btn mt-7"
          >Explore your portal
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, description }) => (<article
            key={title}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
          >
            <Icon
              className="text-blue-700"
              size={30}
            />

            <h3 className="mt-4 text-lg font-bold">
              {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              {description}
            </p>
          </article>))}
        </div>
      </SectionLayout>
    </section>
  );
}
