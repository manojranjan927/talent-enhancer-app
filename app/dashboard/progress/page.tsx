import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ProgressPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const links = await prisma.parentStudent.findMany({
    where: { parentId: user.id },
    include: {
      student: {
        include: {
          user: true,
          enrollments: {
            include: {
              classRoom: true
            }
          }
        }
      }
    }
  });

  const child = links[0]?.student;

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Child Progress" description="Parent view of linked student performance" />
            <Card className="overflow-hidden p-0">
              <table className="min-w-full">
                <thead className="bg-zinc-50 text-left text-sm text-zinc-600">
                  <tr>
                    <th className="px-4 py-3">Child</th>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Schedule</th>
                  </tr>
                </thead>
                <tbody>
                  {child?.enrollments.map((enrollment) => (
                    <tr key={enrollment.id} className="border-t border-zinc-200">
                      <td className="px-4 py-3">{child.user.name}</td>
                      <td className="px-4 py-3">{enrollment.classRoom.title}</td>
                      <td className="px-4 py-3">{enrollment.classRoom.subject}</td>
                      <td className="px-4 py-3">{enrollment.classRoom.schedule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
