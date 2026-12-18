"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Menu, Wallet, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { firebaseUser, authLoading, user } = useApp();
  const isSignedIn = !authLoading && !!firebaseUser;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/en-ke/logo.png"
            alt="WingPoll — Digital Microtask Platform"
            width={132}
            height={36}
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-[#16A34A] transition-colors">
            Home
          </Link>
          <Link
            href="/#how-it-works"
            className="hover:text-[#16A34A] transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/#available-tasks"
            className="hover:text-[#16A34A] transition-colors"
          >
            Available tasks
          </Link>
          <Link
            href="/about"
            className="hover:text-[#16A34A] transition-colors"
          >
            About us
          </Link>
          <Link
            href="/blogs"
            className="hover:text-[#16A34A] transition-colors"
          >
            Blogs
          </Link>
          <Link
            href="/downloads"
            className="hover:text-[#16A34A] transition-colors"
          >
            Downloads
          </Link>
          <Link
            href="/contact"
            className="hover:text-[#16A34A] transition-colors"
          >
            Contact us
          </Link>
        </nav>

        {/* Auth Actions */}
        <div className="hidden md:flex items-center gap-3">
          {authLoading ? null : isSignedIn ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#14532D] bg-[#F0FDF4] border border-emerald-200 rounded-md hover:bg-emerald-100 transition-colors"
                title="Available balance"
              >
                <Wallet className="w-3.5 h-3.5 text-[#16A34A]" />
                <span className="tabular-nums">
                  KSh {(user.availableBalance || 0).toLocaleString()}
                </span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md shadow-xs transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-[#16A34A] transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md shadow-xs transition-colors"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              Home
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              How it works
            </Link>
            <Link
              href="/#available-tasks"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              Available tasks
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              About us
            </Link>
            <Link
              href="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              Blogs
            </Link>
            <Link
              href="/downloads"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              Downloads
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#16A34A]"
            >
              Contact us
            </Link>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
            {authLoading ? null : isSignedIn ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-sm font-bold text-[#14532D] bg-[#F0FDF4] border border-emerald-200 rounded-md"
                >
                  <Wallet className="w-4 h-4 text-[#16A34A]" />
                  KSh {(user.availableBalance || 0).toLocaleString()}
                </Link>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-sm font-semibold text-white bg-[#16A34A] rounded-md"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 text-sm font-semibold text-white bg-[#16A34A] rounded-md"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
