import React from "react";
import { Download } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DownloadsClient } from "@/components/DownloadsClient";

export default function DownloadsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white border-b border-slate-200 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F0FDF4] border border-emerald-200 text-xs font-semibold text-[#14532D]">
              <Download className="w-3.5 h-3.5" />
              <span>Official Software</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              WingPoll Software Downloads
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Download the official WingPoll apps and tools for Windows and
              Android. WingPoll Desktop lets you record your screen activity
              to help train AI models — and earn while you do it. Always
              install software from this page to keep your account and
              earnings safe.
            </p>
          </div>
        </section>

        {/* Download listings */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <DownloadsClient />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
