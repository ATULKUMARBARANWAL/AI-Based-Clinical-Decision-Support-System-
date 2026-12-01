import {
  Clock,
  MapPin,
} from "lucide-react";
import SectionLayout from "@/shared/SectionLayout";
import ContactForm from "../components/ContactForm";
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#102d56] text-white py-20"
    >
      <SectionLayout className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">
            Contact us
          </p>

          <h2 className="text-4xl font-bold mt-4">
            Let's talk about better care.
          </h2>

          <p className="mt-5 text-blue-100 leading-7">
            For portal enquiries, clinician access or general questions, use our demonstration enquiry form.
          </p>

          <div className="mt-8 flex gap-3 items-start">
            <Clock className="shrink-0" />

            <div>
              <b>
                Example support hours
              </b>

              <p className="text-blue-100 mt-1">
                Monday–Friday, 09:00–17:00 UK time
              </p>

              <p className="text-sm text-blue-200">
                No live support or clinician availability.
              </p>
            </div>
          </div>

          <div className="mt-7 flex gap-3 items-start">
            <MapPin />

            <div>
              <b>
                United Kingdom
              </b>

              <p className="text-blue-100">
                Illustrative project location
              </p>
            </div>
          </div>

          <div className="mt-8 border border-blue-400/40 rounded-xl p-5">
            <b>
              Need urgent medical help?
            </b>

            <p className="mt-2 text-sm text-blue-100">For life-threatening emergencies call 999. In England, use
              <a
                className="underline"
                href="https://111.nhs.uk/"
              >NHS 111
              </a>
              for urgent non-emergency help. Elsewhere in the UK, use your local urgent care service. Do not use this prototype for urgent care.
            </p>
          </div>
        </div>

        <ContactForm />
      </SectionLayout>
    </section>
  );
}
