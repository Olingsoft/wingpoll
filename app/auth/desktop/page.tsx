import type { Metadata } from "next";
import React, { Suspense } from "react";
import { WingPollLoader } from "@/components/WingPollLoader";
import { DesktopAuthClient } from "./DesktopAuthClient";

export const metadata: Metadata = {
  title: "Desktop Sign In",
  robots: { index: false, follow: false },
};

export default function DesktopAuthPage() {
  return (
    <Suspense fallback={<WingPollLoader message="Loading Sign In..." />}>
      <DesktopAuthClient />
    </Suspense>
  );
}
