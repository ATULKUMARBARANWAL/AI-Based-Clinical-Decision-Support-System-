"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogOut, UserRound } from "lucide-react";
import type { Session } from "@/features/auth/types/login.types";
interface ProfileMenuProps {
  session: Session;
  onSignOut: () => void;
}
export default function ProfileMenu({ session, onSignOut }: ProfileMenuProps) {
  const [open, setOpen] = useState(false);

  const root = useRef<HTMLDivElement>(null);

  const trigger = useRef<HTMLButtonElement>(null);

  const initials = session.name.trim().split(/\s+/).slice(0, 2)
    .map((name) => name.charAt(0)).join("").toUpperCase() || "U";

  useEffect(() => {
    if (!open)
      return;

    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node))
        setOpen(false);
    }

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);

        trigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown", outside);

    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);

      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (<div
    ref={root}
    className="relative"
  >

    <button
      ref={trigger}
      type="button"
      aria-label={`Account options for ${session.name}`}
      aria-expanded={open}
      onClick={() => setOpen((previous) => !previous)}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-200"
    >

      {initials}
    </button>

    {open && (<div className="absolute right-0 top-full z-50 mt-3 w-56 max-w-[85vw] rounded-xl border border-slate-200 bg-white p-2 shadow-xl">

      <div className="border-b border-slate-100 px-3 py-3">

        <p className="truncate font-semibold">
          {session.name}
        </p>

        <p className="truncate text-xs text-slate-500">
          {session.email}
        </p>
      </div>

      <Link
        href="/profile"
        onClick={() => setOpen(false)}
        className="mt-1 flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-slate-100"
      >
        <UserRound size={18} />
        My profile
      </Link>

      <button
        type="button"
        onClick={() => {
          setOpen(false);
          onSignOut();
        }}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-red-700 hover:bg-red-50"
      >
        <LogOut size={18} />
        Sign out
      </button>
    </div>)}
  </div>);
}
