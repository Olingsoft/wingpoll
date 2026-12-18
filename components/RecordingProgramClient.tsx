"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Check, Copy, KeyRound, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AdvertisementBanner } from "@/components/AdvertisementBanner";
import { IframeBannerAd } from "@/components/IframeBannerAd";
import { NativeAdBanner } from "@/components/NativeAdBanner";
import { PayoutProof } from "@/components/PayoutProof";
import { getOrCreateRecordingKey } from "@/lib/firebase";

const KEY_TTL_MS = 60 * 60 * 1000;

function formatMMSS(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function RecordingProgramClient() {
  const { user } = useApp();
  const [keyInfo, setKeyInfo] = useState<{
    key: string;
    issuedAt: string;
  } | null>(null);
  const [keyLoading, setKeyLoading] = useState(false);
  const [keyFailed, setKeyFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const loadKey = useCallback(async () => {
    if (!user.id) return;
    setKeyLoading(true);
    const result = await getOrCreateRecordingKey(user.id);
    setKeyLoading(false);
    if (result) {
      setKeyInfo(result);
      setKeyFailed(false);
    } else {
      setKeyFailed(true);
    }
  }, [user.id]);

  useEffect(() => {
    if (!user.id) return;
    loadKey();
  }, [user.id, loadKey]);

  // Tick the rotation countdown once per second.
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const rotateAt = keyInfo
    ? new Date(keyInfo.issuedAt).getTime() + KEY_TTL_MS
    : 0;
  const remainingMs = rotateAt - now;

  // When the key expires, fetch a fresh one from Firestore.
  useEffect(() => {
    if (keyInfo && remainingMs <= 0 && !keyLoading) {
      loadKey();
    }
  }, [keyInfo, remainingMs, keyLoading, loadKey]);

  const handleCopy = async () => {
    if (!keyInfo) return;
    try {
      await navigator.clipboard.writeText(keyInfo.key);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — user can select the text manually.
    }
  };

  return (
    <div className="space-y-6">
      <IframeBannerAd />

      <AdvertisementBanner
        position="recording_program_top"
        showPlaceholder
        placeholderTitle="Reach Verified Kenyan Earners"
        placeholderSubtitle="Promote your product or service to active WingPoll members on the Recording Program page."
        placeholderFormat="Top Banner"
      />

      <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-2">
        <KeyRound className="w-4 h-4 text-[#16A34A]" />
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Recording Verification Key
        </h2>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        The WingPoll Desktop app asks for this key on first launch and every
        hour of recording. Keep this page open, copy the key below, and paste
        it into the app to continue earning.
      </p>

      {keyLoading && !keyInfo ? (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-[#16A34A]" />
          <span>Generating your verification key...</span>
        </div>
      ) : keyFailed || !keyInfo ? (
        <div className="space-y-2">
          <p className="text-xs text-red-600">
            Could not load your verification key. Please refresh the page.
          </p>
          <button
            type="button"
            onClick={loadKey}
            className="px-4 py-2 text-xs font-semibold text-[#14532D] bg-[#F0FDF4] border border-emerald-200 hover:bg-emerald-50 rounded-md transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <code className="flex-1 px-4 py-3 rounded-md bg-[#F8FAFC] border border-slate-200 text-sm sm:text-base font-mono font-bold tracking-widest text-slate-900 text-center sm:text-left select-all">
              {keyInfo.key}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Key</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              New key in{" "}
              <span className="font-mono font-semibold text-slate-700 tabular-nums">
                {formatMMSS(remainingMs)}
              </span>
            </span>
            <span>Keys rotate automatically every hour</span>
          </div>
        </div>
      )}
      </div>

      <AdvertisementBanner
        position="recording_program_bottom"
        showPlaceholder
        placeholderTitle="Reach Verified Kenyan Earners"
        placeholderSubtitle="Promote your product or service to active WingPoll members on the Recording Program page."
        placeholderFormat="Bottom Banner"
      />

      <NativeAdBanner />

      <PayoutProof />
    </div>
  );
}
