import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell, StatCard } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";

const values = [
  { label: "Math", value: 82 },
  { label: "Physics", value: 75 },
  { label: "Chemistry", value: 68 },
  { label: "Biology", value: 78 },
  { label: "English", value: 90 },
  { label: "Hindi", value: 72 },
  { label: "History", value: 65 },
  { label: "Geography", value: 70 }
];

export default async function AnalyticsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Analytics" description="Admin-ready subject score visualization" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Avg Score" value="74%" />
              <StatCard label="Attendance" value="89%" />
              <StatCard label="Classes This Month" value="186" />
              <StatCard label="Materials Viewed" value="5.2K" />
            </div>
            <Card className="p-5">
              <div className="mb-4 text-lg font-semibold">Quiz scores by subject</div>
              <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
                {values.map((item) => (
                  <div key={item.label} className="space-y-2 text-center">
                    <div className="text-xs font-medium text-zinc-600">{item.value}%</div>
                    <div className="flex h-40 items-end rounded-2xl border border-zinc-200 bg-zinc-50 p-1">
                      <div className="w-full rounded-xl bg-gradient-to-t from-brand-300 to-brand-100" style={{ height: `${item.value}%` }} />
                    </div>
                    <div className="text-[11px] text-zinc-500">{item.label}</div>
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
