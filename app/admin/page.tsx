"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, ShieldAlert, Timer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { WingPollLoader } from "@/components/WingPollLoader";

const ADMIN_SECTIONS = [
  {
    title: "Software Downloads",
    description:
      "Upload and manage .exe and .apk files shown on the public downloads page.",
    href: "/admin/downloads",
    icon: Download,
  },
  {
    title: "Online Presence Rewards",
    description:
      "Set the KSh-per-hour rate awarded to users for active time on the platform.",
    href: "/admin/rewards",
    icon: Timer,
  },
];

export default function AdminHubPage() {
  const { user, firebaseUser, authLoading } = useApp();
  const isPrivileged = user.role === "admin" || user.role === "agent-admin";

  if (authLoading || !firebaseUser) {
    return <WingPollLoader message="Loading Admin Panel..." />;
  }

  if (!isPrivileged) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">
            Admin Access Required
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            This area is restricted to WingPoll administrators. If you believe
            you should have access, contact support.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold text-slate-900">Admin Panel</h1>
            <p className="text-[11px] text-slate-500">
              Manage downloads, rewards, and platform settings.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ADMIN_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="bg-white border border-slate-200 rounded-lg p-5 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#16A34A] hover:shadow-sm transition-all group"
              >
                <div className="w-10 h-10 rounded-md bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 group-hover:text-[#16A34A]">
                    {section.title}
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    {section.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
