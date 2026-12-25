"use client";

import React, { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { fetchSiteAnnouncement } from "@/lib/firebase";

const DISMISS_KEY = "wingpoll-announcement-dismissed";

/**
 * Site-wide announcement banner driven by Firestore `settings/announcement`.
 * Rendered once in the root layout so it sits above the header on every
 * page. Dismissable per announcement — the X hides it until the admin
 * publishes a different message. Polls every 60s.
 */
export function AnnouncementBanner() {
  const [message, setMessage] = useState("");
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const data = await fetchSiteAnnouncement();
      const next = data.active ? data.message.trim() : "";
      if (cancelled) return;
      setMessage(next);
      setDismissed(
        !next || sessionStorage.getItem(DISMISS_KEY) === next
      );
    };
    void load();
    const timer = setInterval(load, 60_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (!message || dismissed) return null;

  return (
    <div className="w-full bg-amber-400 text-amber-950 border-b border-amber-500/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-center gap-2.5 text-center relative">
        <Megaphone className="w-4 h-4 shrink-0" />
        <p className="text-xs sm:text-sm font-semibold leading-snug pr-6">
          {message}
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            sessionStorage.setItem(DISMISS_KEY, message);
            setDismissed(true);
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-amber-950/70 hover:text-amber-950 hover:bg-amber-950/10 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
