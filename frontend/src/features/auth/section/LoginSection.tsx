import Link from "next/link";
import LoginForm, { type Props } from "../components/LoginForm";
export default function LoginSection(p: Props) {
  return <section className="p-6 flex items-center justify-center">
    <div className="panel w-full max-w-lg">

      <h2 className="text-3xl font-bold">Welcome back
      </h2>

      <p className="muted mt-2 mb-6">Choose your portal to continue.
      </p>

      <LoginForm {...p} />

      <p className="mt-5 text-sm">New patient?
        <Link
          href="/auth/signup"
          className="text-blue-700 font-semibold"
        >Create an account
        </Link>
      </p>

    </div>
  </section>;
}
