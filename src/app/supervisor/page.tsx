"use client";

import SupervisorDashboard from "@/components/SupervisorDashboard";

export default function SupervisorPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] p-6">
      <div className="max-w-6xl mx-auto">
        <SupervisorDashboard />
      </div>
    </div>
  );
}
