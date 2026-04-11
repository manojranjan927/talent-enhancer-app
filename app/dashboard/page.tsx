import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Badge, Card, Container, SectionTitle, Shell, StatCard } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { getDashboardSummary } from "@/lib/dashboard";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const summary = await getDashboardSummary(user.id, user.role);

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title={`${user.role.toLowerCase()} dashboard`} description={`Signed in as ${user.email}`} />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {summary.stats.map((stat) => (
                <StatCard key={stat.label} label={stat.label} value={stat.value} hint={stat.hint} />
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold">Highlights</div>
                    <div className="text-sm text-zinc-500">Live summary for your role</div>
                  </div>
                  <Badge tone="success">Active</Badge>
                </div>
                <div className="space-y-3">
                  {summary.highlights.map((item) => (
                    <div key={item.title + item.subtitle} className="rounded-2xl border border-zinc-200 p-4">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-zinc-500">{item.subtitle}</div>
                      {item.meta ? <div className="mt-1 text-xs text-zinc-400">{item.meta}</div> : null}
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <div className="mb-4 text-lg font-semibold">Materials</div>
                <div className="space-y-3">
                  {summary.materials.length ? (
                    summary.materials.map((material) => (
                      <div key={material.title} className="rounded-2xl border border-zinc-200 p-4">
                        <div className="font-medium">{material.title}</div>
                        <div className="text-sm text-zinc-500">{material.className}</div>
                        {material.size ? <div className="mt-1 text-xs text-zinc-400">{material.size}</div> : null}
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-500">No role-specific materials to display here.</div>
                  )}
                </div>
              </Card>
            </div>

            {(summary.attendance?.length || summary.quizAttempts?.length) ? (
              <div className="grid gap-6 xl:grid-cols-2">
                {summary.attendance?.length ? (
                  <Card className="p-5">
                    <div className="mb-4 text-lg font-semibold">Recent Attendance</div>
                    <div className="space-y-3">
                      {summary.attendance.map((entry) => (
                        <div key={`${entry.date}-${entry.className}`} className="flex items-center justify-between rounded-2xl border border-zinc-200 p-4">
                          <div>
                            <div className="font-medium">{entry.className}</div>
                            <div className="text-sm text-zinc-500">{entry.date}</div>
                          </div>
                          <Badge tone={entry.status === "PRESENT" ? "success" : "muted"}>{entry.status}</Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                ) : null}

                {summary.quizAttempts?.length ? (
                  <Card className="p-5">
                    <div className="mb-4 text-lg font-semibold">Quiz History</div>
                    <div className="space-y-3">
                      {summary.quizAttempts.map((attempt) => (
                        <div key={`${attempt.title}-${attempt.date}`} className="flex items-center justify-between rounded-2xl border border-zinc-200 p-4">
                          <div>
                            <div className="font-medium">{attempt.title}</div>
                            <div className="text-sm text-zinc-500">{attempt.date}</div>
                          </div>
                          <Badge>{attempt.score}</Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                ) : null}
              </div>
            ) : null}
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
