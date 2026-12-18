"use client";

import React from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OnlinePresenceTracker } from "@/components/OnlinePresenceTracker";
import { WingPollLoader } from "@/components/WingPollLoader";

export function RecordingProgramGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { firebaseUser, authLoading } = useApp();

  if (authLoading) {
    return <WingPollLoader message="Checking your session..." />;
  }

  if (!firebaseUser) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8 text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#F0FDF4] flex items-center justify-center">
              <LogIn className="w-5 h-5 text-[#16A34A]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Sign in to access the Recording Program
              </h1>
              <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                The Recording Program is available to WingPoll members only.
                Sign in or create a free account to view your hourly
                verification key and start earning.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/login?next=/recording-program"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register?next=/recording-program"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <OnlinePresenceTracker />
      {children}
    </>
  );
}
