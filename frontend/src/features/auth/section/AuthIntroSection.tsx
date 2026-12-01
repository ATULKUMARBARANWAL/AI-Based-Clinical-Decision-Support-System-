import BrandLogo from "@/common/BrandLogo";
export default function AuthIntroSection() {
  return (<section className="bg-blue-950 text-white p-8 lg:p-20 flex flex-col justify-center">

    <BrandLogo light />

    <h1 className="text-4xl lg:text-5xl font-bold mt-12">Your connected care workspace.
    </h1>

    <p className="text-blue-200 mt-5 text-lg">Share health information and access clinician-reviewed assessments.
    </p>

    <p className="text-blue-200 mt-8">Educational demonstration. Use fictional data only.
    </p>
  </section>);
}
