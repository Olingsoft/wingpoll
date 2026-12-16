"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, ShieldAlert, Timer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { WingPollLoader } from "@/components/WingPollLoader";
import {
  fetchAllTransactionsFromFirestore,
  fetchOnlinePresenceSettings,
  saveOnlinePresenceSettings,
} from "@/lib/firebase";
import { OnlinePresenceSettings } from "@/lib/types";

export default function AdminRewardsPage() {
  const { user, firebaseUser, authLoading } = useApp();
  const isPrivileged = user.role === "admin" || user.role === "agent-admin";

  const [settings, setSettings] = useState<OnlinePresenceSettings>({
    enabled: false,
    kshPerHour: 10,
  });
  const [rateInput, setRateInput] = useState("10");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [payoutStats, setPayoutStats] = useState<{
    count: number;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (!isPrivileged) return;
    fetchOnlinePresenceSettings().then((s) => {
      setSettings(s);
      setRateInput(String(s.kshPerHour));
      setLoading(false);
    });
    fetchAllTransactionsFromFirestore().then((txns) => {
      const presence = txns.filter((t) => t.type === "Online Presence");
      setPayoutStats({
        count: presence.length,
        total: presence.reduce((sum, t) => sum + t.amount, 0),
      });
    });
  }, [isPrivileged]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const rate = Number(rateInput);
    if (!Number.isFinite(rate) || rate < 0) {
      setError("Enter a valid KSh per hour rate (0 or more).");
      return;
    }

    const next: OnlinePresenceSettings = {
      enabled: settings.enabled,
      kshPerHour: rate,
    };
    setSaving(true);
    try {
      await saveOnlinePresenceSettings(next);
      setSettings(next);
      setSuccess("Online presence reward settings saved.");
    } catch {
      setError("Could not save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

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
            This area is restricted to WingPoll administrators.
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link
            href="/admin"
            className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            aria-label="Back to admin panel"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold text-slate-900">
              Online Presence Rewards
            </h1>
            <p className="text-[11px] text-slate-500">
              Reward users for active time spent on the platform.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {payoutStats && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <p className="text-[11px] text-slate-500">Payouts Sent</p>
              <p className="text-lg font-bold text-slate-900">
                {payoutStats.count.toLocaleString()}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <p className="text-[11px] text-slate-500">Total Credited</p>
              <p className="text-lg font-bold text-[#14532D]">
                KSh {payoutStats.total.toLocaleString()}
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Timer className="w-4 h-4 text-[#16A34A]" />
            Reward Rate
          </h2>

          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-md bg-[#F0FDF4] border border-emerald-200 text-xs text-[#14532D]">
              {success}
            </div>
          )}

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enabled}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, enabled: e.target.checked }))
              }
              className="w-4 h-4 rounded border-slate-300 text-[#16A34A] focus:ring-[#16A34A]"
            />
            <span className="text-xs font-semibold text-slate-700">
              Enable online presence rewards
            </span>
          </label>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Rate (KSh per hour online)
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              disabled={loading}
              className="w-full max-w-xs px-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A] disabled:opacity-60"
            />
            <p className="mt-1.5 text-[11px] text-slate-400">
              Users are credited automatically every 5 minutes of active,
              visible time on their dashboard. Example: KSh 12/hour = KSh 1 per
              5 minutes.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving || loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Settings</span>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
