import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";

export default async function MaterialsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Upload Materials" description="Teacher upload form wired to an API-ready backend model" />
            <Card className="p-5">
              <form className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Title</label>
                  <input className="w-full rounded-2xl border border-zinc-200 px-4 py-3" placeholder="Newton's Laws — Complete Notes" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Class</label>
                  <input className="w-full rounded-2xl border border-zinc-200 px-4 py-3" placeholder="Class XI Physics" />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Description</label>
                  <textarea className="min-h-28 w-full rounded-2xl border border-zinc-200 px-4 py-3" placeholder="Short material description" />
                </div>
                <div className="md:col-span-2 rounded-3xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
                  Connect this form to file storage such as S3, Cloudinary, or UploadThing for production file uploads.
                </div>
                <div className="md:col-span-2">
                  <button className="rounded-2xl bg-brand-600 px-5 py-3 font-semibold text-white">Submit Material</button>
                </div>
              </form>
            </Card>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
