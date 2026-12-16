"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FileUp,
  Loader2,
  Monitor,
  ShieldAlert,
  Smartphone,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { WingPollLoader } from "@/components/WingPollLoader";
import {
  deleteDownloadFromFirestore,
  fetchAllDownloadsFromFirestore,
  saveDownloadToFirestore,
} from "@/lib/firebase";
import { formatFileSize, uploadToCloudinary } from "@/lib/cloudinary";
import {
  SoftwareDownload,
  SoftwareFileType,
  SoftwarePlatform,
} from "@/lib/types";

const ALLOWED_EXTENSIONS = ["exe", "apk", "msi", "dmg", "zip"] as const;

const PLATFORMS: SoftwarePlatform[] = [
  "Windows",
  "Android",
  "macOS",
  "Linux",
  "Other",
];

function detectFileType(fileName: string): SoftwareFileType {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "exe" || ext === "apk" || ext === "msi" || ext === "dmg") {
    return ext;
  }
  if (ext === "zip") return "zip";
  return "other";
}

export default function AdminDownloadsPage() {
  const { user, firebaseUser, authLoading } = useApp();

  const [downloads, setDownloads] = useState<SoftwareDownload[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [version, setVersion] = useState("");
  const [platform, setPlatform] = useState<SoftwarePlatform>("Windows");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isPrivileged =
    user.role === "admin" || user.role === "agent-admin";

  useEffect(() => {
    if (!isPrivileged) return;
    fetchAllDownloadsFromFirestore()
      .then((items) => {
        setDownloads(
          items.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))
        );
      })
      .finally(() => setLoading(false));
  }, [isPrivileged]);

  const resetForm = () => {
    setName("");
    setDescription("");
    setVersion("");
    setPlatform("Windows");
    setFile(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setError(null);
    if (!selected) {
      setFile(null);
      return;
    }
    const ext = selected.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXTENSIONS.includes(ext as (typeof ALLOWED_EXTENSIONS)[number])) {
      setError("Only .exe, .apk, .msi, .dmg, and .zip files are allowed.");
      setFile(null);
      e.target.value = "";
      return;
    }
    setFile(selected);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name.trim()) {
      setError("Please enter a software name.");
      return;
    }
    if (!file) {
      setError("Please choose a .exe or .apk file to upload.");
      return;
    }

    setUploading(true);
    try {
      const result = await uploadToCloudinary(file, "wingpoll_downloads");
      const item: SoftwareDownload = {
        id: `dl-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`,
        name: name.trim(),
        description: description.trim(),
        version: version.trim() || undefined,
        platform,
        fileType: detectFileType(result.originalFilename || file.name),
        fileName: result.originalFilename || file.name,
        fileSize: formatFileSize(result.bytes || file.size),
        fileBytes: result.bytes || file.size,
        fileUrl: result.secureUrl,
        cloudinaryPublicId: result.publicId,
        active: true,
        downloads: 0,
        uploadedAt: new Date().toISOString(),
        uploadedBy: user.email || user.name,
      };

      await saveDownloadToFirestore(item);
      setDownloads((prev) => [item, ...prev]);
      setSuccess(`"${item.name}" published to the downloads page.`);
      resetForm();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleToggleActive = async (item: SoftwareDownload) => {
    const updated = { ...item, active: !item.active };
    setDownloads((prev) =>
      prev.map((d) => (d.id === item.id ? updated : d))
    );
    await saveDownloadToFirestore(updated);
  };

  const handleDelete = async (item: SoftwareDownload) => {
    if (!window.confirm(`Delete "${item.name}"? This cannot be undone.`)) {
      return;
    }
    setDownloads((prev) => prev.filter((d) => d.id !== item.id));
    await deleteDownloadFromFirestore(item.id);
  };

  if (authLoading || !firebaseUser) {
    return <WingPollLoader message="Loading Admin Panel..." />;
  }

  if (!isPrivileged) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">
            Admin Access Required
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            This area is restricted to WingPoll administrators. If you believe
            you should have access, contact support.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-base font-bold text-slate-900">
                Software Downloads Manager
              </h1>
              <p className="text-[11px] text-slate-500">
                Upload .exe and .apk files for the public downloads page.
              </p>
            </div>
          </div>
          <Link
            href="/downloads"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] hover:underline"
          >
            <Download className="w-3.5 h-3.5" />
            <span>View public page</span>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Upload Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileUp className="w-4 h-4 text-[#16A34A]" />
            Upload New Software
          </h2>

          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-md bg-[#F0FDF4] border border-emerald-200 text-xs text-[#14532D]">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Software Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. WingPoll Agent for Windows"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Version
              </label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="e.g. 1.0.0"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Platform
            </label>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    platform === p
                      ? "bg-[#16A34A] border-[#16A34A] text-white"
                      : "bg-white border-slate-300 text-slate-600 hover:border-[#16A34A] hover:text-[#16A34A]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Short description shown on the downloads page..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30 focus:border-[#16A34A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Installer File (.exe / .apk) *
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".exe,.apk,.msi,.dmg,.zip"
              onChange={handleFileChange}
              className="w-full text-xs text-slate-600 file:mr-3 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-[#F0FDF4] file:text-[#14532D] file:text-xs file:font-semibold hover:file:bg-emerald-100 cursor-pointer"
            />
            {file && (
              <p className="mt-1.5 text-[11px] text-slate-500">
                Selected: {file.name} ({formatFileSize(file.size)})
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803d] rounded-md disabled:opacity-60 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Uploading &amp; Publishing...</span>
                </>
              ) : (
                <>
                  <FileUp className="w-4 h-4" />
                  <span>Publish Download</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Existing Downloads */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Published Software ({downloads.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-8 flex items-center justify-center text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              <span className="text-xs">Loading...</span>
            </div>
          ) : downloads.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">
              No software uploaded yet. Use the form above to publish the first
              download.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {downloads.map((item) => (
                <li
                  key={item.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-md bg-[#F0FDF4] border border-emerald-200 text-[#16A34A] flex items-center justify-center shrink-0">
                    {item.platform === "Android" ? (
                      <Smartphone className="w-5 h-5" />
                    ) : (
                      <Monitor className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </span>
                      {item.version && (
                        <span className="text-[10px] font-semibold text-slate-400">
                          v{item.version}
                        </span>
                      )}
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                          item.active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-500 border border-slate-200"
                        }`}
                      >
                        {item.active ? "Live" : "Hidden"}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {item.fileName} • {item.fileSize} • {item.downloads}{" "}
                      downloads • {item.platform}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-md text-slate-500 hover:text-[#16A34A] hover:bg-[#F0FDF4]"
                      title="Open file URL"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleToggleActive(item)}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold border cursor-pointer ${
                        item.active
                          ? "border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100"
                          : "border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                      }`}
                    >
                      {item.active ? "Hide" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-2 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
