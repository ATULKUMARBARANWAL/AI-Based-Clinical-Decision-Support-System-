import ProfileMenu from "@/features/profile/components/ProfileMenu";
import type { PortalProps } from "../types/portal.types";

export default function DashboardHeaderSection(p: Pick<PortalProps, "tab" | "session" | "logout">) {
  const { tab } = p;
  return (<header className="bg-white border-b border-blue-100 px-6 py-5 flex justify-between items-center">
    <span className="font-semibold">
      {tab}
    </span>

    <ProfileMenu
      session={p.session}
      onSignOut={p.logout}
    />
  </header>);
}
