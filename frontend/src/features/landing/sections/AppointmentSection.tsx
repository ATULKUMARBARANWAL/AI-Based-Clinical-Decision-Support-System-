import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
export default function AppointmentSection() {
  return (
    <section
      id="appointment"
      className="bg-white py-16 scroll-mt-24"
    >
      <SectionLayout>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#102d56] to-blue-700 p-8 text-white sm:p-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
              Your next step
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Need a Doctor for Check-up?
            </h2>

            <p className="mt-3 text-xl text-blue-100">
              Just Make An Appointment &amp; You're Done!
            </p>

            <p className="mt-4 text-sm text-blue-100">
              Explore the demo patient portal. Live appointment booking is not connected yet.
            </p>
          </div>

          <Link
            href="/auth/login"
            className="mt-7 inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 font-semibold text-blue-800 lg:mt-0"
          >Request an appointment
            <ArrowRight size={20} />
          </Link>
        </div>
      </SectionLayout>
    </section>
  );
}
