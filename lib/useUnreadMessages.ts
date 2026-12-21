"use client";

import { useEffect, useState } from "react";
import { fetchChatMessagesForUserFromFirestore } from "./firebase";

/**
 * Polls the earner's support-chat thread and returns how many staff
 * (admin / agent-admin) messages are still unread.
 */
export function useUnreadMessageCount(
  userId: string | undefined,
  intervalMs = 30000
): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!userId) {
      setCount(0);
      return;
    }
    let cancelled = false;

    const load = async () => {
      const msgs = await fetchChatMessagesForUserFromFirestore(userId);
      if (cancelled) return;
      setCount(
        msgs.filter((m) => m.senderRole !== "user" && !m.read).length
      );
    };

    load();
    const interval = setInterval(load, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [userId, intervalMs]);

  return count;
}
