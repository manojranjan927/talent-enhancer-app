import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Badge, Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";

const modules = [
  { title: "Branding", desc: "Logo, accent color, institute name, contact block", status: "Ready for integration" },
  { title: "Notifications", desc: "Email, SMS, WhatsApp, and in-app alert preferences", status: "UI ready" },
  { title: "Security", desc: "Password policy, session timeout, IP/device logs", status: "Planned" },
  { title: "Offline Cache", desc: "Set which modules remain available without network", status: "Enabled" }
];

export default async function SettingsPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Platform settings" description="Premium-ready control surface for deployment and school customization" />
            <div className="grid gap-4 md:grid-cols-2">
              {modules.map((module) => (
                <Card key={module.title} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-semibold">{module.title}</div>
                      <div className="mt-2 text-sm text-zinc-600">{module.desc}</div>
                    </div>
                    <Badge tone={module.status === 'Enabled' ? 'success' : 'default'}>{module.status}</Badge>
                  </div>
                </Card>
              ))}
            </div>
            <Card className="p-5">
              <div className="text-lg font-semibold">Deployment checklist</div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  'Set production database and JWT secret',
                  'Connect file storage like S3 or Cloudinary',
                  'Enable backups and monitoring',
                  'Configure school branding and domain',
                  'Add payment/billing only if needed',
                  'Turn on CI/CD and migration deploys'
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-zinc-200 p-4 text-sm text-zinc-700">{item}</div>
                ))}
              </div>
            </Card>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
