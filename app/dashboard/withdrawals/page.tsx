"use client";

import React from "react";
import { CheckCircle2, Clock, Smartphone, Wallet } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { StatsCard } from "@/components/StatsCard";
import { WithdrawalForm } from "@/components/WithdrawalForm";
import { StatusBadge } from "@/components/StatusBadge";

export default function WithdrawalsPage() {
  const { user, withdrawals } = useApp();

  const userWithdrawals = withdrawals.filter((w) => w.userId === user.id);
  const completedTotal = userWithdrawals
    .filter((w) => w.status === "Completed")
    .reduce((acc, w) => acc + w.amount, 0);
  const pendingApprovalTotal = userWithdrawals
    .filter((w) => w.status === "Processing")
    .reduce((acc, w) => acc + w.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
          M-Pesa Withdrawals
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Submit a withdrawal request once your available balance reaches KSh
          550. Requests are reviewed and approved by an admin for M-Pesa payout.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Available Balance"
          value={`KSh ${user.availableBalance.toLocaleString()}`}
          subtitle={
            user.availableBalance >= 550
              ? "Eligible to request withdrawal"
              : "Minimum KSh 550 required"
          }
          icon={<Wallet className="w-5 h-5" />}
          highlighted
        />
        <StatsCard
          title="Pending Admin Approval"
          value={`KSh ${pendingApprovalTotal.toLocaleString()}`}
          subtitle="Awaiting admin payout review"
          icon={<Clock className="w-5 h-5" />}
        />
        <StatsCard
          title="Minimum Withdrawal"
          value="KSh 550"
          subtitle="Payment Method: Safaricom M-Pesa"
          icon={<Smartphone className="w-5 h-5" />}
        />
        <StatsCard
          title="Total Approved & Paid"
          value={`KSh ${completedTotal.toLocaleString()}`}
          subtitle="Completed M-Pesa payouts"
          icon={<CheckCircle2 className="w-5 h-5" />}
        />
      </div>

      {/* Withdrawal Form */}
      <div className="max-w-2xl">
        <WithdrawalForm />
      </div>

      {/* Withdrawal History Table */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            My Withdrawal Requests History
          </h2>
          <p className="text-xs text-slate-500">
            Track your submitted M-Pesa withdrawal requests and admin approval
            statuses
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Reference</th>
                  <th className="py-3.5 px-4">Requested Date</th>
                  <th className="py-3.5 px-4">M-Pesa Number</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Admin Review / Receipt Notes</th>
                  <th className="py-3.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {userWithdrawals.map((wth) => (
                  <tr
                    key={wth.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-800 whitespace-nowrap">
                      {wth.reference}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {wth.requestedAt}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-700 whitespace-nowrap">
                      {wth.mpesaNumber}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                      KSh {wth.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {wth.notes || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <StatusBadge status={wth.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
