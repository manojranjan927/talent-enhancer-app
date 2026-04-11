"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell, StatCard } from "@/components/ui";

const resources = [
  ["Newton's Laws — Complete Notes", "Class XI Physics", "2.1 MB"],
  ["Quadratic Equations — Practice Sheet", "Class X Mathematics", "1.4 MB"],
  ["Chemistry Revision Pack", "Class XI Chemistry", "2.5 MB"],
  ["English Grammar Capsule", "Class X English", "1.8 MB"]
];

export default function OfflinePage() {
  const [selected, setSelected] = useState([true, true, false, false]);

  return (
    <Shell>
      <Container>
        <DashboardShell role="STUDENT" userName="Arjun Sharma">
          <div className="space-y-6">
            <SectionTitle title="Offline Settings" description="Choose which content should stay available without internet" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Cached Files" value="2/4" />
              <StatCard label="Storage Used" value="3.5 MB" />
              <StatCard label="Pending Sync" value="0" />
              <StatCard label="Updated" value="Just now" />
            </div>
            <Card className="p-5">
              <div className="mb-4 text-lg font-semibold">Offline materials</div>
              <div className="space-y-3">
                {resources.map((item, index) => (
                  <div key={item[0]} className="flex items-center justify-between rounded-2xl border border-zinc-200 p-4">
                    <div>
                      <div className="font-medium">{item[0]}</div>
                      <div className="text-sm text-zinc-500">{item[1]} • {item[2]}</div>
                    </div>
                    <button
                      onClick={() => {
                        const next = [...selected];
                        next[index] = !next[index];
                        setSelected(next);
                      }}
                      className={`rounded-full px-4 py-2 text-sm font-medium ${selected[index] ? "bg-brand-600 text-white" : "bg-zinc-100 text-zinc-700"}`}
                    >
                      {selected[index] ? "Cached" : "Cache"}
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
