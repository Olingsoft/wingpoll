"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ChatMessage } from "@/lib/types";
import {
  fetchChatMessagesForUserFromFirestore,
  markChatMessagesReadInFirestore,
  sendChatMessageToFirestore,
} from "@/lib/firebase";

function formatMessageTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-KE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MessagesPage() {
  const { user } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [chatError, setChatError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;

    const load = async () => {
      const list = await fetchChatMessagesForUserFromFirestore(user.id);
      if (cancelled) return;
      list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      setMessages(list);
      setLoading(false);

      // Mark staff replies as read once the earner views the thread
      const unreadStaffIds = list
        .filter((m) => m.senderRole !== "user" && !m.read)
        .map((m) => m.id);
      if (unreadStaffIds.length > 0) {
        await markChatMessagesReadInFirestore(unreadStaffIds);
        if (!cancelled) {
          setMessages((prev) =>
            prev.map((m) =>
              unreadStaffIds.includes(m.id) ? { ...m, read: true } : m
            )
          );
        }
      }
    };

    load();
    const interval = setInterval(load, 8000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user?.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = reply.trim();
    if (!text || !user?.id || sending) return;

    const msg: ChatMessage = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      threadId: user.id,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      senderId: user.id,
      senderName: user.name,
      senderRole: "user",
      text,
      createdAt: new Date().toISOString(),
      read: false,
    };

    setSending(true);
    setChatError(null);
    setReply("");
    setMessages((prev) => [...prev, msg]);
    try {
      await sendChatMessageToFirestore(msg);
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      setReply(text);
      setChatError("Message failed to send. Please try again.");
    }
    setSending(false);
    scrollToBottom();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
          Messages
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Chat directly with the WingPoll admin team about your account,
          tasks, or payouts.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden">
        {/* Thread header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">WingPoll Support</p>
            <p className="text-[11px] text-slate-500">
              Admin team • replies usually within a few hours
            </p>
          </div>
        </div>

        {/* Messages area */}
        <div className="h-[420px] overflow-y-auto px-4 sm:px-5 py-4 space-y-3 bg-slate-50/60">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <Loader2 className="w-5 h-5 text-[#16A34A] animate-spin" />
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-2">
              <div className="w-11 h-11 rounded-full bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                No messages yet
              </p>
              <p className="text-xs text-slate-500 max-w-xs">
                Send a message below and the admin team will get back to you
                here.
              </p>
            </div>
          ) : (
            messages.map((m) => {
              const mine = m.senderRole === "user";
              return (
                <div
                  key={m.id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] sm:max-w-[70%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                      mine
                        ? "bg-[#16A34A] text-white rounded-br-sm"
                        : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
                    }`}
                  >
                    {!mine && (
                      <p className="text-[10px] font-bold uppercase tracking-wide text-[#16A34A] mb-0.5">
                        {m.senderName || "Admin"}
                      </p>
                    )}
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                    <p
                      className={`text-[10px] mt-1 ${
                        mine ? "text-emerald-100" : "text-slate-400"
                      }`}
                    >
                      {formatMessageTime(m.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Compose */}
        {chatError && (
          <div className="px-3.5 pt-3">
            <p className="text-[11px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-1.5">
              {chatError}
            </p>
          </div>
        )}
        <form
          onSubmit={handleSend}
          className="border-t border-slate-100 p-3.5 flex items-end gap-2"
        >
          <textarea
            rows={1}
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
            placeholder="Type your message to the admin team..."
            className="flex-1 px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:bg-white focus:border-[#16A34A] resize-none"
          />
          <button
            type="submit"
            disabled={!reply.trim() || sending}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] disabled:opacity-50 rounded-md cursor-pointer transition-colors"
          >
            {sending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
