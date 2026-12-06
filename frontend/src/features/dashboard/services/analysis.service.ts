import { api } from "@/features/auth/services/api";
import type { Intake, Finding } from "@/features/dashboard/types/portal.types";
export async function requestAnalysis(data: Intake): Promise<Finding> {
  const result = await api('/assessments/analyse', {
    method: 'POST', body: JSON.stringify(data)
  });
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
