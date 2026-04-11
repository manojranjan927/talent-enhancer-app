import Link from "next/link";
import { ArrowRight, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { Brand } from "@/components/brand";
import { Card, Container, Shell } from "@/components/ui";

export default function HomePage() {
  return (
    <Shell>
      <Container>
        <div className="grid min-h-[88vh] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
              Production-ready starter
            </div>
            <Brand />
            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Full-stack learning platform for <span className="text-brand-700">desktop</span> and <span className="text-brand-700">mobile</span>
            </h1>
            <p className="max-w-2xl text-base text-zinc-600 md:text-lg">
              Role-based dashboards for student, teacher, parent, and admin. Includes secure login, Prisma + PostgreSQL, protected APIs, and deployment docs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/login" className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700">
                Open Login <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="rounded-2xl border border-zinc-200 px-5 py-3 font-semibold text-zinc-700 transition hover:bg-zinc-50">
                See Features
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                [Wifi, "Online Ready"],
                [WifiOff, "Offline UX"],
                [RefreshCw, "Sync Friendly"]
              ].map(([Icon, label]) => (
                <Card key={label as string} className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-medium">{label as string}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-6 md:p-8">
            <div className="space-y-5">
              <div className="text-xl font-semibold">Included in this starter</div>
              <ul className="space-y-3 text-sm text-zinc-600">
                <li>• Next.js App Router frontend + backend in one repository</li>
                <li>• Prisma ORM with PostgreSQL schema for roles, classes, quizzes, attendance, materials</li>
                <li>• Cookie-based JWT authentication with role-aware route protection</li>
                <li>• REST-style API routes for auth, dashboard summaries, materials, users</li>
                <li>• Responsive dashboards and mobile bottom navigation</li>
                <li>• Seeded demo accounts for admin, teacher, student, and parent</li>
              </ul>
              <div className="rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-600">
                Recommended first run: copy <code>.env.example</code> to <code>.env</code>, run migrations, seed data, then start development.
              </div>
            </div>
          </Card>
        </div>

        <div id="features" className="grid gap-4 pb-12 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Student", "Live classes, materials, attendance, quiz history"],
            ["Teacher", "Class overview, upload materials, quiz-ready data model"],
            ["Parent", "Child progress and attendance overview"],
            ["Admin", "User counts, analytics-ready endpoints, system visibility"]
          ].map(([title, desc]) => (
            <Card key={title} className="p-5">
              <div className="text-lg font-semibold">{title}</div>
              <div className="mt-2 text-sm text-zinc-600">{desc}</div>
            </Card>
          ))}
        </div>
      </Container>
    </Shell>
  );
}
