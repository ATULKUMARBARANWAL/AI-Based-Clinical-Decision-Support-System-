import type { Intake, Finding } from "@/features/dashboard/types/portal.types";
export async function requestAnalysis(data: Intake): Promise<Finding> {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== 'false')
    throw new Error('Demo mode: AI backend is not connected. You can still document a manual clinical review.');
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base)
    throw new Error('Configure NEXT_PUBLIC_API_URL first.');
  const res = await fetch(base.replace(/\/$/, '') + '/assessments/analyse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok)
    throw new Error('Analysis request failed.');
  const result = await res.json();
  for (const key of [
    'findings',
    'conditions',
    'risk',
    'evidence',
    'options',
    'limitations'
  ])
    if (typeof result?.[key] !== 'string')
      throw new Error('Unexpected analysis response.');
  return result as Finding;
}
