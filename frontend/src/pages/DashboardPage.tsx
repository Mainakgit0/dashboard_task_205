import React from "react";
import { ExamWidget } from "../features/exam/components/ExamWidget";
import { DVSWidget } from "../features/dvs/components/DVSWidget";
import { FeeWidget } from "../features/fee/components/FeeWidget";
import { Activity } from "lucide-react";

export function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-10 min-h-screen text-foreground">
      <div className="flex items-center justify-between space-y-2 mb-10 pb-4">
        <h2 className="text-4xl font-extrabold tracking-tight flex items-center gap-3 drop-shadow-sm">
          <Activity className="h-10 w-10 text-primary animate-pulse" />
          System Dashboard
        </h2>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ExamWidget />
        <DVSWidget />
        <FeeWidget />
      </div>
    </div>
  );
}
