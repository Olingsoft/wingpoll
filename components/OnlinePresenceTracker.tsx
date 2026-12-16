"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { awardOnlinePresenceReward } from "@/lib/firebase";

const TICK_MS = 15_000;
const FLUSH_THRESHOLD_MS = 5 * 60_000; // award every 5 accumulated visible minutes

/**
 * Tracks how long the signed-in user keeps the dashboard tab visible and
 * periodically credits an "Online Presence" reward based on the admin-set
 * KSh/hour rate stored in Firestore `settings/onlinePresence`.
 * Renders nothing.
 */
export function OnlinePresenceTracker() {
  const { firebaseUser, user, refreshUserProfile } = useApp();
  const userIdRef = useRef(user.id);
  const refreshRef = useRef(refreshUserProfile);

  useEffect(() => {
    userIdRef.current = user.id;
    refreshRef.current = refreshUserProfile;
  });

  useEffect(() => {
    if (!firebaseUser) return;

    let visibleMs = 0;
    let lastTick = Date.now();
    let flushing = false;

    const flush = async () => {
      const minutes = Math.floor(visibleMs / 60_000);
      if (minutes < 1 || flushing) {
        if (minutes >= 1) visibleMs -= minutes * 60_000;
        return;
      }
      visibleMs -= minutes * 60_000;
      flushing = true;
      try {
        const updated = await awardOnlinePresenceReward(
          userIdRef.current,
          minutes
        );
        if (updated) {
          await refreshRef.current();
        }
      } catch {
        // Ignore — will retry on next flush
      } finally {
        flushing = false;
      }
    };

    const interval = setInterval(() => {
      const now = Date.now();
      if (document.visibilityState === "visible") {
        visibleMs += now - lastTick;
      }
      lastTick = now;
      if (visibleMs >= FLUSH_THRESHOLD_MS) {
        flush();
      }
    }, TICK_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flush();
      }
    };
    const handlePageHide = () => {
      flush();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      flush();
    };
  }, [firebaseUser]);

  return null;
}
