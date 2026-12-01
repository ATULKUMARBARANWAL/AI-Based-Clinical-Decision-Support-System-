import { redirect } from "next/navigation";
export default function DashboardRedirectContainer() {
  redirect("/auth/login");
}
