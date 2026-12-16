import type { Metadata } from "next";
import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Downloads — WingPoll Tools & Apps",
  description:
    "Download official WingPoll software for Windows and Android. Get the latest .exe installers and .apk apps to manage your microtask earning account.",
  path: "/downloads",
  keywords: [
    "WingPoll downloads",
    "WingPoll app download",
    "WingPoll Windows software",
    "WingPoll Android apk",
  ],
});

export default function DownloadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
