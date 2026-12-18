"use client";

import React, { useEffect, useState } from "react";
import {
  Download,
  FileArchive,
  Loader2,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  fetchAllDownloadsFromFirestore,
  incrementDownloadCount,
} from "@/lib/firebase";
import { SoftwareDownload, SoftwarePlatform } from "@/lib/types";

const PLATFORM_ICONS: Record<SoftwarePlatform, React.ElementType> = {
  Windows: Monitor,
  Android: Smartphone,
  macOS: Monitor,
  Linux: Monitor,
  Other: FileArchive,
};

const PLATFORM_BADGE_STYLES: Record<SoftwarePlatform, string> = {
  Windows: "bg-blue-50 border-blue-200 text-blue-700",
  Android: "bg-emerald-50 border-emerald-200 text-emerald-700",
  macOS: "bg-slate-100 border-slate-300 text-slate-700",
  Linux: "bg-amber-50 border-amber-200 text-amber-700",
  Other: "bg-slate-50 border-slate-200 text-slate-600",
};

// Bundled desktop installer — hosted on Cloudflare R2 so it does not
// depend on the Firestore downloads collection, Cloudinary, or repo size.
const DESKTOP_INSTALLER_URL =
  "https://pub-8c134b59eb7d48c0863d84e1e1f09cde.r2.dev/Wingpoll-Setup-1.0.0.exe";

const BUNDLED_DOWNLOADS: SoftwareDownload[] = [
  {
    id: "bundled-wingpoll-desktop",
    name: "WingPoll Desktop",
    description: "Record what you do on your computer and earn.",
    version: "1.0",
    platform: "Windows",
    fileType: "exe",
    fileName: "Wingpoll-Setup-1.0.0.exe",
    fileSize: "172.8 MB",
    fileBytes: 181246534,
    fileUrl: DESKTOP_INSTALLER_URL,
    active: true,
    downloads: 0,
    uploadedAt: "2026-12-18T00:00:00.000Z",
    uploadedBy: "WingPoll",
  },
];

export function DownloadsClient() {
  const [downloads, setDownloads] = useState<SoftwareDownload[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllDownloadsFromFirestore()
      .then((items) => {
        const bundledNames = new Set(
          BUNDLED_DOWNLOADS.map((d) => d.fileName)
        );
        setDownloads(
          [
            ...BUNDLED_DOWNLOADS,
            ...items.filter(
              (item) =>
                item.active !== false &&
                !bundledNames.has(item.fileName)
            ),
          ].sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = (item: SoftwareDownload) => {
    if (!item.id.startsWith("bundled-")) {
      incrementDownloadCount(item.id);
    }
    setDownloads((prev) =>
      prev.map((d) =>
        d.id === item.id ? { ...d, downloads: d.downloads + 1 } : d
      )
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        <span className="text-xs font-medium">Loading downloads...</span>
      </div>
    );
  }

  if (downloads.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-10 text-center space-y-2">
        <Download className="w-8 h-8 text-slate-300 mx-auto" />
        <h2 className="text-sm font-bold text-slate-900">
          No downloads available yet
        </h2>
        <p className="text-xs text-slate-500">
          Check back soon — new WingPoll software releases will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {downloads.map((item) => {
        const Icon = PLATFORM_ICONS[item.platform] || FileArchive;
        return (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <div className="w-12 h-12 rounded-md bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" />
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {item.name}
                </h2>
                <span
                  className={`inline-block px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wide ${PLATFORM_BADGE_STYLES[item.platform]}`}
                >
                  {item.platform}
                </span>
                {item.version && (
                  <span className="text-[11px] font-semibold text-slate-400">
                    v{item.version}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                <span className="font-mono uppercase">.{item.fileType}</span>
                <span>{item.fileName}</span>
                <span>{item.fileSize}</span>
                <span>{item.downloads.toLocaleString()} downloads</span>
              </div>
            </div>

            <a
              href={item.fileUrl}
              download={item.fileName}
              onClick={() => handleDownload(item)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md shadow-xs transition-colors shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </a>
          </div>
        );
      })}

      <div className="flex items-start gap-2.5 pt-2 text-[11px] text-slate-400">
        <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
        <p>
          All files on this page are hosted and verified by WingPoll. Never
          download WingPoll software from unofficial sources.
        </p>
      </div>
    </div>
  );
}
