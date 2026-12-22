"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdvertisementBanner } from "@/components/AdvertisementBanner";
import { IframeBannerAd } from "@/components/IframeBannerAd";
import { NativeAdBanner } from "@/components/NativeAdBanner";
import { useApp } from "@/context/AppContext";
import { HOME_FAQS } from "@/lib/home-data";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Create an account",
    description:
      "Sign up in under a minute using your email and Kenyan M-Pesa phone number.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Choose a task",
    description:
      "Browse available microtasks filtered by category, time required, and KSh reward.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Complete the task",
    description:
      "Download the task attachment, extract information or format text following clear instructions.",
    icon: FileText,
  },
  {
    step: "04",
    title: "Submit for review",
    description:
      "Enter your structured output or upload the formatted file for quality verification.",
    icon: CheckCircle2,
  },
  {
    step: "05",
    title: "Request withdrawal",
    description:
      "Once your balance reaches KSh 550, submit a withdrawal request for admin approval and M-Pesa payout.",
    icon: Wallet,
  },
];

const LANDING_CATEGORIES = [
  {
    title: "Data Entry",
    description:
      "Enter receipt items, invoices, and business records into clean structured tables.",
    rewardRange: "KSh 50 – KSh 110 / task",
    icon: Database,
  },
  {
    title: "Image Transcription",
    description:
      "Read scanned notices, handwritten delivery notes, and signs and type them accurately.",
    rewardRange: "KSh 60 – KSh 95 / task",
    icon: ImageIcon,
  },
  {
    title: "Document Processing",
    description:
      "Convert raw meeting notes or drafts into neatly structured Word or PDF documents.",
    rewardRange: "KSh 80 – KSh 150 / task",
    icon: FileSpreadsheet,
  },
  {
    title: "Information Extraction",
    description:
      "Extract email addresses, phone contacts, and company names from business directories.",
    rewardRange: "KSh 55 – KSh 90 / task",
    icon: Sparkles,
  },
  {
    title: "Text Formatting",
    description:
      "Standardize product descriptions, headings, bullet points, and capitalization rules.",
    rewardRange: "KSh 65 – KSh 120 / task",
    icon: FileText,
  },
  {
    title: "Research Tasks",
    description:
      "Verify county postal codes, business sectors, and public directory details.",
    rewardRange: "KSh 45 – KSh 85 / task",
    icon: Search,
  },
];

// FAQs imported from @/lib/home-data

export function HomeClient() {
  const { tasks, submissions, user } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const submittedTaskIds = new Set(
    submissions.filter((s) => s.userId === user.id).map((s) => s.taskId)
  );
  const previewTasks = tasks
    .filter((t) => t.active && !submittedTaskIds.has(t.id))
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative border-b border-slate-200 py-20 sm:py-28 overflow-hidden bg-slate-950">
          <Image
            src="/en-ke/hero-bg.jpg"
            alt="WingPoll digital microtask workspace on a laptop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-8 space-y-6">
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  A Smarter Way to Get{" "}
                  <span className="text-[#4ade80]">Digital Work Done.</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                  Access a growing collection of simple digital assignments
                  designed around everyday computer skills. From extracting
                  information and organizing data to processing documents, find
                  tasks that match your abilities and interests. Prefer
                  screen-based work? WingPoll Desktop records your activity to
                  help train AI models, and the Recording Program pays you by
                  the hour for your active time.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md shadow-xs transition-colors"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/recording-program"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-white/30 rounded-md transition-colors"
                  >
                    <span>Recording Program</span>
                  </Link>
                </div>

                <a
                  href="https://pub-8c134b59eb7d48c0863d84e1e1f09cde.r2.dev/Wingpoll-Setup-1.0.0.exe"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ade80] hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download WingPoll Desktop for Windows</span>
                </a>

                {/* Key Trust Indicators */}
                <div className="pt-5 grid grid-cols-3 gap-4 border-t border-white/20 max-w-lg">
                  <div>
                    <p className="text-lg font-bold text-white">KSh 550</p>
                    <p className="text-xs text-slate-300">Min. M-Pesa Payout</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">50–150</p>
                    <p className="text-xs text-slate-300">KSh Per Microtask</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#4ade80]">M-Pesa</p>
                    <p className="text-xs text-slate-300">Approved Payouts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Task review support note"
          className="border-b border-amber-200 bg-amber-50 py-3"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start sm:items-center gap-3 text-xs text-amber-900">
            <Clock className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-amber-600" />
            <p>
              <span className="font-semibold">Task review delay?</span> If your
              submission is taking longer than expected, email{" "}
              <a
                href="mailto:wingpollteam@yahoo.com"
                className="font-semibold underline hover:text-amber-700"
              >
                wingpollteam@yahoo.com
              </a>{" "}
              with your account email and task details.
            </p>
          </div>
        </section>

        {/* TOP LEADERBOARD AD SPACE */}
        <section
          aria-label="Sponsored Leaderboard"
          className="py-5 bg-[#F8FAFC] border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <IframeBannerAd />
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-16 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                Simple 5-Step Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                How Wingpoll Works
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Designed for anyone with basic computer or smartphone skills. No
                complex bidding or long proposals required.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-9 h-9 rounded-md bg-[#F0FDF4] border border-emerald-100 text-[#16A34A] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-400">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MID-PAGE PROMOTIONAL BANNER AD SPACE (renders only when active ad exists) */}
        <AdvertisementBanner position="homepage_promo" />

        {/* TASK CATEGORIES SECTION */}
        <section
          id="available-tasks"
          className="py-16 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                  Digital Microtasks
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  Task Categories
                </h2>
                <p className="text-sm text-slate-600 mt-1 max-w-xl">
                  Choose from a variety of structured microtasks tailored to
                  your skills and available time.
                </p>
              </div>
              <Link
                href="/dashboard/tasks"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] hover:text-[#14532D]"
              >
                <span>Browse All Available Tasks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {LANDING_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 hover:border-emerald-300 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-md bg-white border border-slate-200 text-[#16A34A] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-[#14532D] bg-[#F0FDF4] px-2.5 py-1 rounded border border-emerald-200">
                        {cat.rewardRange}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Live Marketplace Preview */}
            <div className="pt-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  Featured Live Tasks on Wingpoll
                </h3>
                <Link
                  href="/dashboard/tasks"
                  className="text-xs font-semibold text-[#16A34A] hover:underline"
                >
                  View all {tasks.length} tasks →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {previewTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-medium px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                          {task.category}
                        </span>
                        <span className="text-xs font-bold text-[#16A34A]">
                          KSh {task.reward}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-slate-900 mb-1 line-clamp-1">
                        {task.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">
                        {task.shortDescription}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.estimatedTime}
                      </span>
                      <Link
                        href={`/dashboard/tasks/${task.id}`}
                        className="font-semibold text-[#16A34A] hover:text-[#14532D]"
                      >
                        Start Task →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <AdvertisementBanner position="homepage_video_spotlight" />
          </div>
        </section>

        {/* EARNINGS, REFERRALS & WITHDRAWALS EXPLANATION */}
        <section id="about-us" className="py-16 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 1. Earnings Explanation */}
              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Transparent Task Earnings
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Task rewards vary depending on task complexity, estimated
                  time, and accuracy requirements. Every task clearly displays
                  its exact KSh reward upfront before you begin.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Simple Research & Sorting: KSh 45 – KSh 75</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Image & Receipt Data Entry: KSh 65 – KSh 95</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Document & PDF Formatting: KSh 95 – KSh 150</span>
                  </li>
                </ul>
              </div>

              {/* 2. Referral Section */}
              <div className="bg-[#F0FDF4] border border-emerald-200 rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#16A34A] text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#14532D]">
                  Referral Rewards Program
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Invite friends using your personal referral code or link and
                  earn commission bonuses when they become active contributors on
                  the platform.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-[#14532D]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Earn KSh 20 per qualified referred user</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Reward unlocks after friend completes 3 tasks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Real-time referral tracking in your dashboard</span>
                  </li>
                </ul>
              </div>

              {/* 3. Withdrawal Section */}
              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-md bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  M-Pesa Withdrawal Requests
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Request a payout once your available balance reaches our
                  minimum threshold of <strong>KSh 550</strong>. Requests are
                  verified and approved by an admin before disbursement to your
                  Kenyan M-Pesa number.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Minimum withdrawal threshold: KSh 550</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Admin review & approval for secure M-Pesa payout</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Full transaction history & reference receipts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* NATIVE PARTNER CARDS AD SPACE */}
        <section
          aria-label="Sponsored Partner Offers"
          className="py-10 bg-[#F8FAFC] border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Sponsored Partner Offers
              </span>
              <Link
                href="/contact"
                className="text-[11px] font-semibold text-[#16A34A] hover:underline"
              >
                Partner with WingPoll →
              </Link>
            </div>
            <NativeAdBanner />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AdvertisementBanner position="homepage_native_left" compact />
              <AdvertisementBanner position="homepage_native_right" compact />
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                Got Questions?
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left bg-white hover:bg-slate-50 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180 text-[#16A34A]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed bg-slate-50/50 border-t border-slate-100 ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HELPFUL RESOURCES & INTERNAL LINKS */}
        <section
          aria-label="Helpful Resources"
          className="py-12 bg-[#F8FAFC] border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Learn More About WingPoll
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Explore our earner guides, quality standards, and support
                  resources.
                </p>
              </div>
              <Link
                href="/blogs"
                className="text-xs font-semibold text-[#16A34A] hover:underline"
              >
                Read All Earner Guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/about"
                className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#16A34A]/60 transition-colors"
              >
                <h3 className="text-xs font-bold text-slate-900">
                  About WingPoll Kenya
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Our mission, quality review process, and M-Pesa payout model.
                </p>
              </Link>
              <Link
                href="/task-guidelines"
                className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#16A34A]/60 transition-colors"
              >
                <h3 className="text-xs font-bold text-slate-900">
                  Task Quality Guidelines
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Formatting and accuracy rules for high submission approval.
                </p>
              </Link>
              <Link
                href="/faq"
                className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#16A34A]/60 transition-colors"
              >
                <h3 className="text-xs font-bold text-slate-900">
                  Full FAQ Directory
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Answers on account activation, task reviews, and withdrawals.
                </p>
              </Link>
              <Link
                href="/help-center"
                className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#16A34A]/60 transition-colors"
              >
                <h3 className="text-xs font-bold text-slate-900">
                  Earner Help Center
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Step-by-step onboarding, verification, and support guides.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <AdvertisementBanner position="homepage_bottom_banner" />
      </main>

      <Footer />
    </div>
  );
}

