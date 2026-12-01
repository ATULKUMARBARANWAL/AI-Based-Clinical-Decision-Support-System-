export type Role = 'patient' | 'doctor' | 'admin';
export type Account = {
  role: Role;
  name: string;
  email: string;
  password: string;
};
export type Session = {
  role: Role;
  name: string;
  email?: string;
  patientId?: string;
};
