"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Loader2, Timer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { OnlinePresenceTracker } from "@/components/OnlinePresenceTracker";
import { fetchOnlinePresenceSettings } from "@/lib/firebase";
import { OnlinePresenceSettings } from "@/lib/types";

function formatHMS(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function RecordingProgramClient() {
  const { firebaseUser, authLoading } = useApp();
  const [settings, setSettings] = useState<OnlinePresenceSettings | null>(null);
  const [visibleSeconds, setVisibleSeconds] = useState(0);

  useEffect(() => {
    fetchOnlinePresenceSettings().then(setSettings);
  }, []);

  useEffect(() => {
    if (!firebaseUser || !settings?.enabled) return;
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        setVisibleSeconds((s) => s + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [firebaseUser, settings?.enabled]);

  const estimatedEarnings = settings
    ? (visibleSeconds / 3600) * settings.kshPerHour
    : 0;
  const programEnabled = Boolean(settings?.enabled && settings.kshPerHour > 0);

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {firebaseUser && <OnlinePresenceTracker />}

      <div className="flex items-center gap-2">
        <Timer className="w-4 h-4 text-[#16A34A]" />
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Recording Session
        </h2>
      </div>

      {authLoading || settings === null ? (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-[#16A34A]" />
          <span>Loading recording program status...</span>
        </div>
      ) : !firebaseUser ? (
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sign in to start recording your active time on WingPoll and earn
            KSh rewards for every hour you stay engaged.
            {programEnabled && settings
              ? ` Current rate: KSh ${settings.kshPerHour.toLocaleString()} per hour.`
              : ""}
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#14532D] bg-[#F0FDF4] border border-emerald-200 hover:bg-emerald-50 rounded-md transition-colors"
            >
              <span>Login</span>
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md transition-colors"
            >
              <span>Create Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : !programEnabled ? (
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          The Recording Program is currently paused. Please check back later or
          contact support for updates.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#16A34A]" />
            </span>
            <p className="text-xs font-semibold text-[#14532D]">
              Recording active time — keep this tab visible to keep earning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Session time
              </p>
              <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
                {formatHMS(visibleSeconds)}
              </p>
            </div>
            <div className="rounded-md border border-emerald-200 bg-[#F0FDF4] p-4">
              <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide">
                Estimated earnings
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#14532D] tabular-nums">
                KSh {estimatedEarnings.toFixed(2)}
              </p>
              <p className="mt-0.5 text-[11px] text-emerald-700/80">
                at KSh {settings?.kshPerHour.toLocaleString()}/hour
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Time only counts while this page is visible and you are active.
            Rewards are credited automatically to your WingPoll balance in
            small intervals while you stay online.
          </p>
        </div>
      )}
    </div>
  );
}
