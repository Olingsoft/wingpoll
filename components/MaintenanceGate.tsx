"use client";

import React, { useEffect, useState } from "react";
import { Construction } from "lucide-react";
import { fetchMaintenanceSettings } from "@/lib/firebase";
import { WingPollLoader } from "@/components/WingPollLoader";

/**
 * Site-wide maintenance switch driven by Firestore `settings/maintenance`.
 * When enabled, every page on the portal shows the maintenance screen
 * instead of its normal content. Polls every 30s so toggling takes
 * effect without a hard refresh. The admin console is a separate app
 * and is unaffected.
 */
export function MaintenanceGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"loading" | "up" | "down">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const data = await fetchMaintenanceSettings();
      if (cancelled) return;
      setState(data.enabled ? "down" : "up");
      setMessage(data.message.trim());
    };
    void load();
    const timer = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (state === "loading") {
    return <WingPollLoader message="Loading WingPoll..." />;
  }

  if (state === "down") {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
            <Construction className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900">
              We&apos;ll Be Right Back
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {message ||
                "WingPoll is currently undergoing scheduled maintenance. Please check back soon."}
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              WingPoll — Microtask Earning Platform
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
