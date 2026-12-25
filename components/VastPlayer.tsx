"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";

interface VastPlayerProps {
  vastUrl: string;
  onProgress: (watchedSeconds: number) => void;
  onEnded?: () => void;
}

/** Resolve a VAST tag (following one VASTAdTagURI redirect) to a media file URL. */
async function resolveVastMediaUrl(tagUrl: string): Promise<string | null> {
  const res = await fetch(tagUrl, {
    headers: { Accept: "application/xml,text/xml,*/*" },
  });
  if (!res.ok) return null;
  const xml = new DOMParser().parseFromString(await res.text(), "text/xml");

  const pickMediaFile = () => {
    const files = Array.from(xml.getElementsByTagName("MediaFile"));
    const mp4 = files.find((f) =>
      (f.getAttribute("type") || "").includes("mp4")
    );
    return (mp4 ?? files[0])?.textContent?.trim() || null;
  };

  const direct = pickMediaFile();
  if (direct) return direct;

  // VAST wrapper — follow the nested tag URI once
  const wrapper = xml.getElementsByTagName("VASTAdTagURI")[0]?.textContent?.trim();
  if (wrapper && wrapper !== tagUrl) {
    const res2 = await fetch(wrapper, {
      headers: { Accept: "application/xml,text/xml,*/*" },
    });
    if (res2.ok) {
      const xml2 = new DOMParser().parseFromString(await res2.text(), "text/xml");
      const files = Array.from(xml2.getElementsByTagName("MediaFile"));
      const mp4 = files.find((f) =>
        (f.getAttribute("type") || "").includes("mp4")
      );
      return (mp4 ?? files[0])?.textContent?.trim() || null;
    }
  }
  return null;
}

/**
 * Minimal VAST-compliant player: resolves the tag to a progressive MP4 and
 * plays it in a native <video> element. Reports *actually watched* seconds
 * (timeupdate deltas, so seeking doesn't inflate progress) via onProgress.
 */
export function VastPlayer({ vastUrl, onProgress, onEnded }: VastPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const watchedRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    watchedRef.current = 0;
    lastTimeRef.current = 0;
    onProgress(0);
    resolveVastMediaUrl(vastUrl)
      .then((url) => {
        if (cancelled) return;
        if (url) setSrc(url);
        else setError("This video ad has no playable media.");
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load the video ad.");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vastUrl]);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const delta = v.currentTime - lastTimeRef.current;
    lastTimeRef.current = v.currentTime;
    // Count only forward playback deltas (ignore seeks/jumps backwards)
    if (delta > 0 && delta <= 1.5) {
      watchedRef.current += delta;
      onProgress(Math.floor(watchedRef.current));
    }
  };

  const handleSeeked = () => {
    const v = videoRef.current;
    if (v) lastTimeRef.current = v.currentTime;
  };

  if (error) {
    return (
      <div className="p-6 text-center text-xs text-red-600 flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4" />
        <span>{error}</span>
      </div>
    );
  }

  if (!src) {
    return (
      <div className="p-10 text-center text-xs text-slate-400">
        Loading video ad...
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      playsInline
      className="w-full max-h-[420px] bg-black"
      onTimeUpdate={handleTimeUpdate}
      onSeeked={handleSeeked}
      onEnded={onEnded}
    />
  );
}
