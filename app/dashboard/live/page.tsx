import { redirect } from "next/navigation";
import { PlayCircle } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function LiveClassesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const student = await prisma.studentProfile.findUnique({
    where: { userId: user.id },
    include: {
      enrollments: {
        include: { classRoom: true }
      }
    }
  });

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Live Classes" description="Join active or upcoming classes" />
            <div className="grid gap-4 xl:grid-cols-2">
              {student?.enrollments.map((enrollment) => (
                <Card key={enrollment.classRoom.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                      <PlayCircle className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{enrollment.classRoom.title}</div>
                      <div className="text-sm text-zinc-500">{enrollment.classRoom.subject} • {enrollment.classRoom.schedule}</div>
                      <div className="mt-4 inline-flex rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white">
                        {enrollment.classRoom.isLive ? "Join Live" : "View Schedule"}
                      </div>
                    </div>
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
