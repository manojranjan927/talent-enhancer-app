"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Home, LogOut, Settings, Shield, Upload, UserRound, Users, GraduationCap, ChevronDown, Lock } from "lucide-react";
import clsx from "clsx";
import type { Role } from "@prisma/client";
import { Brand } from "@/components/brand";

const roleNav: Record<Role, Array<{ label: string; href: string }>> = {
  ADMIN: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/dashboard/analytics" },
    { label: "Users", href: "/dashboard/users" },
    { label: "Reports", href: "/dashboard/reports" },
    { label: "Settings", href: "/dashboard/settings" }
  ],
  TEACHER: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Classes", href: "/dashboard/classes" },
    { label: "Upload Materials", href: "/dashboard/materials" },
    { label: "Reports", href: "/dashboard/reports" },
    { label: "Settings", href: "/dashboard/settings" }
  ],
  STUDENT: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Live Classes", href: "/dashboard/live" },
    { label: "Offline", href: "/dashboard/offline" },
    { label: "Settings", href: "/dashboard/settings" }
  ],
  PARENT: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Child Progress", href: "/dashboard/progress" },
    { label: "Settings", href: "/dashboard/settings" }
  ]
};

function roleIcon(role: Role) {
  switch (role) {
    case "ADMIN":
      return <Shield className="h-4 w-4" />;
    case "TEACHER":
      return <Upload className="h-4 w-4" />;
    case "STUDENT":
      return <GraduationCap className="h-4 w-4" />;
    case "PARENT":
      return <Users className="h-4 w-4" />;
  }
}

export function DashboardShell({
  role,
  userName,
  children
}: {
  role: Role;
  userName: string;
  children: React.ReactNode;
}) {
  const nav = useMemo(() => roleNav[role], [role]);
  const [online, setOnline] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-soft md:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <Brand />
          <div className="hidden flex-1 items-center justify-center xl:flex">
            <div className="flex flex-wrap items-center gap-2">
              {nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 self-end xl:self-auto">
            <button
              onClick={() => setOnline((value) => !value)}
              className={clsx(
                "rounded-full px-3 py-2 text-sm font-medium",
                online ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-700"
              )}
            >
              {online ? "Online" : "Offline"}
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 rounded-2xl border border-zinc-200 px-3 py-2 hover:bg-zinc-50 transition"
              >
                {roleIcon(role)}
                <div className="text-sm font-medium">{userName}</div>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {showMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-zinc-200 bg-white shadow-xl z-50">
                  <button
                    onClick={() => {
                      window.location.href = "/dashboard/profile";
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-700 hover:bg-zinc-50 border-b border-zinc-100"
                  >
                    <UserRound className="h-4 w-4" />
                    <span>Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      window.location.href = "/dashboard/change-password";
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-700 hover:bg-zinc-50 border-b border-zinc-100"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Change Password</span>
                  </button>
                  <form action="/api/auth/logout" method="post" className="contents">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-rose-700 hover:bg-rose-50 rounded-b-2xl">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 xl:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-sm text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {online ? "Sync complete — all content is up to date." : "Offline mode — cached content is shown."}
        </div>
        <div className="text-sm text-emerald-700">Responsive layout active for desktop and mobile</div>
      </div>

      <div className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-soft md:p-6">{children}</div>

      <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-24px)] max-w-md -translate-x-1/2 rounded-3xl border border-zinc-200 bg-white/95 p-2 shadow-2xl backdrop-blur xl:hidden">
        <div className="grid grid-cols-4 gap-2">
          <Link href="/dashboard" className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs text-zinc-500 hover:bg-zinc-100">
            <Home className="h-5 w-5" />
            <span>{nav[0]?.label ?? "Home"}</span>
          </Link>
          <Link href={nav[1]?.href ?? "/dashboard"} className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs text-zinc-500 hover:bg-zinc-100">
            <BookOpen className="h-5 w-5" />
            <span>{nav[1]?.label ?? "Nav"}</span>
          </Link>
          <Link href={nav[nav.length - 1]?.href ?? "/dashboard"} className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs text-zinc-500 hover:bg-zinc-100">
            <Settings className="h-5 w-5" />
            <span>{nav[nav.length - 1]?.label ?? "Settings"}</span>
          </Link>
          <form action="/api/auth/logout" method="post" className="contents">
            <button className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs text-zinc-500 hover:bg-zinc-100">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
