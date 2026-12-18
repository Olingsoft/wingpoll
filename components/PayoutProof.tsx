"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, Banknote, Loader2, Users } from "lucide-react";
import { fetchAllWithdrawalsFromFirestore } from "@/lib/firebase";
import { Withdrawal } from "@/lib/types";

function maskName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "WingPoll Member";
  const first = parts[0];
  const lastInitial =
    parts.length > 1 ? ` ${parts[parts.length - 1][0].toUpperCase()}.` : "";
  return `${first}${lastInitial}`;
}

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function PayoutProof() {
  const [payouts, setPayouts] = useState<Withdrawal[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAllWithdrawalsFromFirestore().then((all) => {
      if (cancelled) return;
      const completed = all
        .filter((w) => w.status === "Completed")
        .sort((a, b) =>
          (b.processedAt || b.requestedAt).localeCompare(
            a.processedAt || a.requestedAt
          )
        );
      setPayouts(completed);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (payouts === null) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 flex items-center justify-center">
        <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
      </div>
    );
  }

  if (payouts.length === 0) return null;

  const totalPaid = payouts.reduce((sum, w) => sum + w.amount, 0);
  const uniqueMembers = new Set(payouts.map((w) => w.userId)).size;
  const recent = payouts.slice(0, 6);

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-2">
        <BadgeCheck className="w-4 h-4 text-[#16A34A]" />
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Verified M-Pesa Payouts
        </h2>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        Real withdrawals completed by WingPoll members. Every payout below was
        reviewed by our team and sent directly to the member&apos;s M-Pesa
        number.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-md bg-[#F8FAFC] border border-slate-200 p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <Banknote className="w-3.5 h-3.5" />
            Total Paid Out
          </div>
          <p className="mt-1 text-lg font-bold text-[#14532D] tabular-nums">
            KSh {totalPaid.toLocaleString()}
          </p>
        </div>
        <div className="rounded-md bg-[#F8FAFC] border border-slate-200 p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <BadgeCheck className="w-3.5 h-3.5" />
            Completed Payouts
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">
            {payouts.length.toLocaleString()}
          </p>
        </div>
        <div className="rounded-md bg-[#F8FAFC] border border-slate-200 p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <Users className="w-3.5 h-3.5" />
            Paid Members
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">
            {uniqueMembers.toLocaleString()}
          </p>
        </div>
      </div>

      <ul className="divide-y divide-slate-100 border border-slate-100 rounded-md">
        {recent.map((w) => (
          <li
            key={w.id}
            className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
          >
            <div className="min-w-0">
              <p className="font-semibold text-slate-800 truncate">
                {maskName(w.userName)}
              </p>
              <p className="text-[11px] text-slate-400">
                {formatDate(w.processedAt || w.requestedAt)}
              </p>
            </div>
            <span className="shrink-0 font-bold text-[#14532D] tabular-nums">
              KSh {w.amount.toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
