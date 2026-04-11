import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function UsersPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 20
  });

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Users" description="Recent platform users" />
            <Card className="overflow-hidden p-0">
              <table className="min-w-full">
                <thead className="bg-zinc-50 text-left text-sm text-zinc-600">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((entry) => (
                    <tr key={entry.id} className="border-t border-zinc-200">
                      <td className="px-4 py-3">{entry.name}</td>
                      <td className="px-4 py-3">{entry.email}</td>
                      <td className="px-4 py-3">{entry.role}</td>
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
