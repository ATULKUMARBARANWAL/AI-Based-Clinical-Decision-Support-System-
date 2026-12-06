export type Role = "doctor" | "admin";

export type Session = {
  role: Role;
  name: string;
  email: string;
};