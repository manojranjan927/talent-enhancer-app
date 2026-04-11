import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Badge, Card, Container, SectionTitle, Shell, StatCard } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";

const rows = [
  ["Monthly Attendance", "92%", "Stable"],
  ["Homework Completion", "87%", "Improving"],
  ["Average Quiz Score", "78%", "Good"],
  ["Material Consumption", "71%", "Needs push"],
];

export default async function ReportsPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Premium reports" description="Printable academic summaries and operational insights" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Monthly Active Users" value="1,284" hint="Across mobile and desktop" />
              <StatCard label="Attendance Trend" value="+4.2%" hint="Compared to last month" />
              <StatCard label="Avg. Quiz Uplift" value="+7%" hint="Revision helped most in Maths" />
              <StatCard label="Retention" value="94%" hint="Students still active after 30 days" />
            </div>
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-lg font-semibold">Academic summary</div>
                <Badge tone="success">Export-ready layout</Badge>
              </div>
              <div className="space-y-3">
                {rows.map(([title, value, status]) => (
                  <div key={title} className="flex items-center justify-between rounded-2xl border border-zinc-200 p-4">
                    <div>
                      <div className="font-medium">{title}</div>
                      <div className="text-sm text-zinc-500">Institution-wide report metric</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">{value}</div>
                      <div className="text-xs text-zinc-500">{status}</div>
                    </div>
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
