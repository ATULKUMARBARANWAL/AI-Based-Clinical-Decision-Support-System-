import Link from "next/link";
import SectionLayout from "@/shared/SectionLayout";
import BrandLogo from "@/common/BrandLogo";
export default function Footer() {
  return (
    <footer className="bg-[#0b203e] text-blue-100 py-12">
      <SectionLayout className="grid sm:grid-cols-3 gap-8">
        <div>
          <BrandLogo light />

          <p className="text-sm mt-4 leading-6">
            A clinical decision support educational prototype. Independent of the NHS.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white">
            Explore
          </h3>

          <div className="grid gap-3 mt-4 text-sm">
            <a href="#about">About us
            </a>

            <a href="#services">Our services
            </a>

            <a href="#contact">Contact
            </a>

            <Link href="/auth/login">Sign in
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white">
            Privacy & safety
          </h3>

          <p className="text-sm mt-4 leading-6">
            Use fictional information only. This prototype stores demonstration records in your browser. It does not provide diagnosis, prescriptions or emergency services.
          </p>
        </div>
      </SectionLayout>

      <SectionLayout className="mt-10 pt-6 border-t border-white/15 text-xs">©
        {new Date().getFullYear()}
        CarePulse · UK educational demonstration
      </SectionLayout>
    </footer>
  );
}
