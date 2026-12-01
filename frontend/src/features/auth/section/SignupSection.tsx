import Link from "next/link";
import SignupForm, { type SignupData } from "../components/SignupForm";
export default function SignupSection(p: {
  onSubmit: (d: SignupData) => void;
  error: string;
  busy: boolean;
}) {
  return <section className="p-6 flex items-center justify-center">
    <div className="panel w-full max-w-lg">

      <h2 className="text-3xl font-bold">Create your account
      </h2>

      <p className="muted mt-2 mb-6">Register as a patient to access your care portal.
      </p>

      <SignupForm {...p} />

      <p className="mt-5 text-sm">Already registered?
        <Link
          href="/auth/login"
          className="text-blue-700 font-semibold"
        >Sign in
        </Link>
      </p>

    </div>
  </section>;
}
