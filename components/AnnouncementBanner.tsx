"use client";

import React, { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { fetchSiteAnnouncement } from "@/lib/firebase";

/**
 * Site-wide announcement banner driven by Firestore `settings/announcement`.
 * Rendered at the top of the public homepage and inside the earner
 * dashboard so every visitor and every user sees it. Polls every 60s.
 */
export function AnnouncementBanner() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const data = await fetchSiteAnnouncement();
      if (!cancelled) {
        setMessage(data.active ? data.message.trim() : "");
      }
    };
    void load();
    const timer = setInterval(load, 60_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (!message) return null;

  return (
    <div className="w-full bg-amber-400 text-amber-950 border-b border-amber-500/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-center gap-2.5 text-center">
        <Megaphone className="w-4 h-4 shrink-0" />
        <p className="text-xs sm:text-sm font-semibold leading-snug">
          {message}
        </p>
      </div>
    </div>
  );
}
