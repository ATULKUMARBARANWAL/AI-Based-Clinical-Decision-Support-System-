import { NextResponse } from "next/server";
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true")
    return NextResponse.json({ error: "Demo disabled" }, { status: 403 });

  const { role, email, password } = await request.json().catch(() => ({}));

  const accounts = [
    {
      role: "patient",
      name: "Demo Patient",
      email: process.env.DEMO_PATIENT_EMAIL,
      password: process.env.DEMO_PATIENT_PASSWORD,
      patientId: "P-001"
    },
    {
      role: "doctor",
      name: "Demo Doctor",
      email: process.env.DEMO_DOCTOR_EMAIL,
      password: process.env.DEMO_DOCTOR_PASSWORD
    },
    {
      role: "admin",
      name: "Demo Admin",
      email: process.env.DEMO_ADMIN_EMAIL,
      password: process.env.DEMO_ADMIN_PASSWORD
    },
  ];

  const account = accounts.find(a => a.email && a.password && a.role === role && a.email.toLowerCase() === email && a.password === password);

  if (!account)
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  return NextResponse.json({
    role: account.role,
    name: account.name,
    email: account.email,
    patientId: account.patientId
  });
}
