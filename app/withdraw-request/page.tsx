"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  Wallet,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ConfirmationModal } from "@/components/ConfirmationModal";

const kenyanPhoneRegex = /^(?:254|\+254|0)(7\d{8}|1\d{8})$/;
const MIN_WITHDRAWAL = 550;

function WithdrawRequestInner() {
  const { user, firebaseUser, authLoading, requestWithdrawal } = useApp();
  const searchParams = useSearchParams();

  const [amount, setAmount] = useState<string>("");
  const [mpesaNumber, setMpesaNumber] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [receipt, setReceipt] = useState<{
    reference: string;
    amount: number;
    mpesaNumber: string;
  } | null>(null);

  const balance = user.availableBalance || 0;

  useEffect(() => {
    if (authLoading || !firebaseUser) return;
    setMpesaNumber(user.mpesaNumber || "");
    const raw = searchParams.get("amount");
    const parsed = raw ? Number(raw) : NaN;
    const initial =
      Number.isFinite(parsed) && parsed >= MIN_WITHDRAWAL
        ? Math.min(Math.floor(parsed), Math.floor(balance))
        : balance >= MIN_WITHDRAWAL
          ? Math.floor(balance)
          : "";
    setAmount(initial === "" ? "" : String(initial));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, firebaseUser?.uid]);

  const parsedAmount = Number(amount);
  const amountValid =
    Number.isFinite(parsedAmount) &&
    parsedAmount >= MIN_WITHDRAWAL &&
    parsedAmount <= balance;
  const mpesaValid = kenyanPhoneRegex.test(mpesaNumber.trim());

  const handleSubmit = () => {
    setError(null);
    if (!amountValid) {
      setError(
        `Enter an amount between KSh ${MIN_WITHDRAWAL} and your balance of KSh ${balance.toLocaleString()}.`
      );
      return;
    }
    if (!mpesaValid) {
      setError(
        "Enter a valid M-Pesa number (e.g. 0712345678 or +254712345678)."
      );
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    const record = requestWithdrawal(
      Math.floor(parsedAmount),
      mpesaNumber.trim()
    );
    setConfirmOpen(false);
    setReceipt({
      reference: record.reference,
      amount: record.amount,
      mpesaNumber: record.mpesaNumber,
    });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#14532D] text-white">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
            Wingpoll
          </p>
          <h1 className="text-lg font-bold mt-0.5">
            M-Pesa Withdrawal Request
          </h1>
          <p className="text-xs text-emerald-100/80 mt-1">
            Review your details and send the request to our team
          </p>
        </div>

        <div className="px-6 py-5">
          {authLoading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading your account…
            </div>
          ) : !firebaseUser ? (
            <div className="text-center py-6 space-y-4">
              <p className="text-sm text-slate-600">
                Please sign in to your Wingpoll account to request a
                withdrawal.
              </p>
              <Link
                href="/login"
                className="inline-block px-5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
              >
                Sign In
              </Link>
            </div>
          ) : receipt ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Request Sent ({receipt.reference})
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  KSh {receipt.amount.toLocaleString()} to {receipt.mpesaNumber}{" "}
                  is pending admin approval. We&apos;ll process your M-Pesa
                  payout in the next withdrawal window.
                </p>
              </div>
              <Link
                href="/dashboard/withdrawals"
                className="inline-block px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                View Withdrawal History
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Account details */}
              <div className="rounded-xl border border-slate-200 divide-y divide-slate-100">
                <div className="flex items-center gap-3 px-4 py-3">
                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-slate-400 font-semibold">
                      Name
                    </p>
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {user.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-slate-400 font-semibold">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <Wallet className="w-4 h-4 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-slate-400 font-semibold">
                      Available Balance
                    </p>
                    <p className="text-sm font-bold text-[#16A34A]">
                      KSh {balance.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* M-Pesa number */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  M-Pesa Number to Receive Funds
                </label>
                <input
                  type="tel"
                  value={mpesaNumber}
                  onChange={(e) => setMpesaNumber(e.target.value)}
                  placeholder="0712345678"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Formats: 07XXXXXXXX, 01XXXXXXXX, or +2547XXXXXXXX
                </p>
              </div>

              {/* Amount */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Amount (KSh)
                  </label>
                  <button
                    type="button"
                    onClick={() => setAmount(String(Math.floor(balance)))}
                    className="text-xs font-semibold text-[#16A34A] hover:text-[#14532D] cursor-pointer"
                  >
                    Withdraw Max
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    KSh
                  </span>
                  <input
                    type="number"
                    min={MIN_WITHDRAWAL}
                    max={Math.floor(balance)}
                    step="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 600"
                    className="w-full pl-11 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Minimum KSh {MIN_WITHDRAWAL.toLocaleString()} • Available
                  KSh {balance.toLocaleString()}
                </p>
              </div>

              {balance < MIN_WITHDRAWAL && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
                  Your balance is below the KSh {MIN_WITHDRAWAL} minimum.
                  Keep completing tasks to unlock withdrawals.
                </div>
              )}

              {error && (
                <p className="text-xs text-red-600 font-medium">{error}</p>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={balance < MIN_WITHDRAWAL}
                className="w-full py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803d] disabled:bg-slate-300 text-white text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Request Withdrawal
              </button>

              <p className="text-center text-[11px] text-slate-400">
                An admin reviews every request before sending M-Pesa. Payouts
                run twice monthly.
              </p>
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        title="Submit M-Pesa Withdrawal Request"
        description="Confirm your withdrawal details below. Our team will send the funds to your M-Pesa number after review."
        confirmLabel="Submit Withdrawal Request"
        summaryItems={[
          { label: "Name", value: user.name },
          { label: "Email", value: user.email },
          {
            label: "Amount",
            value: `KSh ${Math.floor(parsedAmount).toLocaleString()}`,
          },
          { label: "M-Pesa Number", value: mpesaNumber.trim() },
          {
            label: "Remaining Balance",
            value: `KSh ${Math.max(0, balance - Math.floor(parsedAmount)).toLocaleString()}`,
          },
        ]}
      />
    </div>
  );
}

export default function WithdrawRequestPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
        </div>
      }
    >
      <WithdrawRequestInner />
    </Suspense>
  );
}
