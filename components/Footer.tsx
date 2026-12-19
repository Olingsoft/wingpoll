import React from "react";
import Link from "next/link";

const SOCIAL_LINKS = [
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@wingpoll",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/wingpoll",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/wingpoll",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/wingpoll",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-100">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center">
              <img
                src="/en-ke/logo.png"
                alt="WingPoll — Digital Microtask Platform"
                width={118}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Clean, reliable digital microtask platform empowering earners in
              Kenya to complete simple online tasks and withdraw rewards via
              M-Pesa.
            </p>
            <p className="text-xs text-slate-400">Nairobi, Kenya</p>
            <a
              href="mailto:wingpoll.info@yahoo.com"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#16A34A] transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              wingpoll.info@yahoo.com
            </a>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WingPoll on ${social.name}`}
                  title={`WingPoll on ${social.name}`}
                  className="w-8 h-8 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:text-[#16A34A] hover:border-emerald-300 hover:bg-[#F0FDF4] flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-x-8 gap-y-10">
            {/* Platform */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3.5">
                Platform
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link href="/about" className="hover:text-[#16A34A]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#how-it-works"
                    className="hover:text-[#16A34A]"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard/tasks"
                    className="hover:text-[#16A34A]"
                  >
                    Explore Tasks
                  </Link>
                </li>
                <li>
                  <Link
                    href="/task-guidelines"
                    className="hover:text-[#16A34A]"
                  >
                    Task Guidelines
                  </Link>
                </li>
                <li>
                  <Link href="/downloads" className="hover:text-[#16A34A]">
                    Downloads
                  </Link>
                </li>
                <li>
                  <Link
                    href="/recording-program"
                    className="hover:text-[#16A34A]"
                  >
                    Recording Program
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-[#16A34A]">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3.5">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link href="/blogs" className="hover:text-[#16A34A]">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/help-center" className="hover:text-[#16A34A]">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#16A34A]">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#16A34A]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3.5">
                Legal
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-[#16A34A]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-[#16A34A]"
                  >
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="hover:text-[#16A34A]"
                  >
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="hover:text-[#16A34A]">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3.5">
                Community
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link
                    href="/community-guidelines"
                    className="hover:text-[#16A34A]"
                  >
                    Community Guidelines
                  </Link>
                </li>
                <li>
                  <Link href="/feedback" className="hover:text-[#16A34A]">
                    Feedback
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#16A34A]">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          <p>© 2026 WingPoll. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
