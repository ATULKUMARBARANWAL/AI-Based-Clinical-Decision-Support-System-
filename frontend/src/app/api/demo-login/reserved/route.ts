import { NextResponse } from "next/server";
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true")
    return NextResponse.json({}, { status: 403 });

  const { email } = await request.json().catch(() => ({}));

  return NextResponse.json({
    reserved: [
      process.env.DEMO_PATIENT_EMAIL,
      process.env.DEMO_DOCTOR_EMAIL,
      process.env.DEMO_ADMIN_EMAIL
    ].some(e => e && e.toLowerCase() === email)
  });
}
