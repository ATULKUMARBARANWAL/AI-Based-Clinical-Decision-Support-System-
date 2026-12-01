import type { Role, Session } from "@/features/auth/types/login.types";

export type Patient = {
  id: string;
  name: string;
  age: string;
  gender: string;
  contact: string;
  active: boolean;
};
export type Intake = {
  patientId: string;
  name: string;
  age: string;
  gender: string;
  contact: string;
  symptoms: string;
  duration: string;
  severity: string;
  temperature: string;
  systolic: string;
  diastolic: string;
  heartRate: string;
  oxygen: string;
  weight: string;
  history: string;
  allergies: string;
  medications: string;
  labs: string;
};
export type Finding = {
  findings: string;
  conditions: string;
  risk: string;
  evidence: string;
  options: string;
  limitations: string;
};
export type Case = {
  id: string;
  data: Intake;
  created: string;
  status: 'Submitted' | 'Awaiting review' | 'Reviewed';
  result?: Finding;
  notes?: string;
  decision?: string;
  followUp?: string;
};

export type PortalProps = {
  role: Role;
  session: Session;
  people: Patient[];
  cases: Case[];
  tab: string;
  setTab: (s: string) => void;
  query: string;
  setQuery: (s: string) => void;
  data: Intake;
  setData: (d: Intake) => void;
  start: (p?: Patient) => void;
  submit: () => void;
  item?: Case;
  open: (id: string) => void;
  toggle: (id: string) => void;
  logout: () => void;
  analyse: () => Promise<void>;
  publish: (notes: string, decision: string, followUp: string) => void;
};
