import LoginForm, { type Props } from "../components/LoginForm";
export default function LoginSection(p: Props) {
  return <section className="p-6 flex items-center justify-center">
    <div className="panel w-full max-w-lg">

      <h2 className="text-3xl font-bold">Welcome back
      </h2>

      <p className="muted mt-2 mb-6">Sign in as a doctor or super admin.
      </p>

      <LoginForm {...p} />

      <p className="mt-5 text-sm muted">Doctor accounts are created by the super admin.</p>

    </div>
  </section>;
}
