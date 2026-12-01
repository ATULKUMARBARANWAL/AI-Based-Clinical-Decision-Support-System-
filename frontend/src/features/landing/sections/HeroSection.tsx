import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import SectionLayout from "@/shared/SectionLayout";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#e6f3fa]">
      <SectionLayout className="relative grid min-h-[600px] items-center gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-16">

        {/* Left Side Content */}
        <div className="relative z-10">

          <p className="mb-5 text-xl font-semibold text-slate-900 sm:text-2xl">
            CarePulse Healthcare, United Kingdom
          </p>

          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#007c98] sm:text-5xl lg:text-6xl xl:text-7xl">
            Your Health,

            <span className="block">
              Our Priority.
            </span>

            <span className="block text-[#efa600]">
              Better Care Starts Here.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
            Connecting patients and healthcare professionals
            through modern technology for a more informed
            and personalised healthcare experience.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#007c98] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#00647c]"
            >
              Access Patient Portal

              <ArrowRight size={20} />
            </Link>

            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-[#007c98] px-7 py-4 font-semibold text-[#007c98] transition-colors hover:bg-white"
            >
              Explore Services
            </Link>
          </div>

        </div>

        {/* Right Side Doctor Image */}
        <div className="relative mx-auto flex min-h-[380px] w-full max-w-[600px] items-end justify-center sm:min-h-[480px] lg:min-h-[560px]">

          {/* Blue Background Shape */}
          <div
            aria-hidden="true"
            className="absolute bottom-[5%] left-[8%] h-[58%] w-[84%] rotate-12 rounded-[45%_55%_40%_60%] bg-[#10b8d7]"
          />

          {/* Yellow Background Shape */}
          <div
            aria-hidden="true"
            className="absolute right-[5%] top-[28%] h-[48%] w-[42%] rotate-[25deg] rounded-[100px] bg-[#ffd34e]"
          />

          {/* Coral Background Shape */}
          <div
            aria-hidden="true"
            className="absolute bottom-[3%] left-[20%] h-[25%] w-[38%] -rotate-12 rounded-full bg-[#ff746b]"
          />

          {/* Small Decorative Shape */}
          <div
            aria-hidden="true"
            className="absolute bottom-[12%] left-[4%] h-12 w-12 rotate-45 rounded-2xl bg-[#ff746b]"
          />

          {/* Doctor Photograph */}
          <Image
            src="/images/doctor.png"
            alt="Healthcare professional welcoming patients"
            width={700}
            height={800}
            priority
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="relative z-10 h-[380px] w-full object-contain object-bottom sm:h-[480px] lg:h-[560px]"
          />

        </div>

      </SectionLayout>
    </section>
  );
}