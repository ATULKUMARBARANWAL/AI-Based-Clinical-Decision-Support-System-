"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Menu,
  X,
  ArrowUpRight,
  UserRound,
  LayoutDashboard,
  LogOut,
  ChevronDown,
} from "lucide-react";

import SectionLayout from "@/shared/SectionLayout";
import BrandLogo from "@/common/BrandLogo";

import {
  getSession,
  setSession,
} from "@/features/auth/services/session";

import type { Session } from "@/features/auth/types/login.types";

interface HeaderProps {
  links: string[][];
}

export default function Header({ links }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(false);
  const [session, setUser] = useState<Session | null>(null);

  useEffect(() => {
    const refresh = () => {
      setUser(getSession());
    };

    refresh();

    window.addEventListener("storage", refresh);
    window.addEventListener("carepulse-session", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("carepulse-session", refresh);
    };
  }, []);

  const initials = session?.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0))
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    setSession(null);
    setUser(null);
    setProfile(false);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-200/60 bg-[#e6f3fa]/95 shadow-sm backdrop-blur-md">
      <SectionLayout className="flex h-20 items-center justify-between gap-6">

        {/* Brand Logo */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([name, href]) => (
            <Link
              key={href}
              href={href}
              className="group relative whitespace-nowrap py-2 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:text-[#007c98]"
            >
              {name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-[#007c98] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          {session ? (
            <div className="relative">

              {/* Profile Button */}
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={profile}
                onClick={() => setProfile((previous) => !previous)}
                className="flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 p-1.5 pr-3 transition-colors hover:bg-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
                  {initials}
                </span>

                <ChevronDown
                  size={16}
                  className={`text-slate-600 transition-transform duration-200 ${
                    profile ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Profile Dropdown */}
              {profile && (
                <div className="absolute right-0 top-full mt-4 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                  {/* Account Information */}
                  <div className="border-b border-slate-100 bg-sky-50 px-5 py-4">
                    <p className="truncate font-semibold text-slate-900">
                      {session.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {session.email}
                    </p>
                  </div>

                  {/* Account Navigation */}
                  <div className="space-y-1 p-2">
                    <Link
                      href="/profile"
                      onClick={() => setProfile(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#007c98]"
                    >
                      <UserRound size={18} />
                      My profile
                    </Link>

                    <Link
                      href={`/dashboard/${session.role}`}
                      onClick={() => setProfile(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#007c98]"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-slate-100 p-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="hidden items-center justify-center gap-2 rounded-lg bg-[#007c98] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#00647c] lg:inline-flex"
            >
              Sign in
              <ArrowUpRight size={18} />
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((previous) => !previous)}
            className="rounded-lg p-2.5 text-slate-700 transition-colors hover:bg-sky-200/50 lg:hidden"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </SectionLayout>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-sky-200/60 bg-[#e6f3fa] lg:hidden">
          <SectionLayout className="py-5">
            <nav className="flex flex-col gap-2">
              {links.map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-[#007c98]"
                >
                  {name}
                </Link>
              ))}

              {!session && (
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#007c98] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#00647c]"
                >
                  Sign in
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </nav>
          </SectionLayout>
        </div>
      )}
    </header>
  );
}