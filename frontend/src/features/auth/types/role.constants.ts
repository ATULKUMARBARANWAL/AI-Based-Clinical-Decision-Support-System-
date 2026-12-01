import type { Role } from "./login.types";

export const roleNames: Record<Role, string> = {
  patient: 'User / Patient',
  doctor: 'Doctor',
  admin: 'Super Admin'
};
