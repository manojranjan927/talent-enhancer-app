import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ClassesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const teacher = await prisma.teacherProfile.findUnique({
    where: { userId: user.id },
    include: {
      classes: true
    }
  });

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="My Classes" description="Teacher class overview" />
            <div className="grid gap-4 xl:grid-cols-2">
              {teacher?.classes.map((classRoom) => (
                <Card key={classRoom.id} className="p-5">
                  <div className="font-semibold">{classRoom.title}</div>
                  <div className="text-sm text-zinc-500">{classRoom.subject} • {classRoom.grade}</div>
                  <div className="mt-2 text-sm text-zinc-500">{classRoom.schedule}</div>
                  <div className="mt-4 inline-flex rounded-xl bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700">
                    {classRoom.isLive ? "Live enabled" : "Scheduled"}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
