import React, { Suspense } from "react";
import type { Metadata } from "next";
import TaskDetailsClient from "@/components/TaskDetailsClient";
import { buildPageMetadata } from "@/lib/seo";

export const instant = false;

export const metadata: Metadata = buildPageMetadata({
  title: "Task Workspace",
  description: "Complete and submit your WingPoll microtask.",
  path: "/dashboard/tasks",
  noIndex: true,
});

export default function TaskWorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-xs text-slate-500">
          Loading task workspace...
        </div>
      }
    >
      <TaskDetailsClient />
    </Suspense>
  );
}
