"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Shell, Container, Card, SectionTitle } from "@/components/ui";
import { DashboardShell } from "@/components/dashboard-shell";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const response = await fetch("/api/auth/me");
      if (!response.ok) {
        router.push("/login");
        return;
      }
      const userData = await response.json();
      setUser(userData);
      setName(userData.name);
    };
    checkUser();
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (!name.trim()) {
      setError("Name cannot be empty");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to update profile");
        setLoading(false);
        return;
      }

      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    }
    setLoading(false);
  }

  if (!user) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6 max-w-md">
            <SectionTitle title="Profile Settings" description="Update your profile information" />

            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Name</label>
                  <input
                    className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Email</label>
                  <input
                    className="w-full rounded-2xl border border-zinc-200 px-4 py-3 bg-zinc-50"
                    value={user.email}
                    disabled
                    type="email"
                  />
                  <p className="mt-1 text-xs text-zinc-500">Email cannot be changed</p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Role</label>
                  <div className="w-full rounded-2xl border border-zinc-200 px-4 py-3 bg-zinc-50 text-zinc-700 capitalize">
                    {user.role}
                  </div>
                </div>

                {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
                {message && <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </form>
            </Card>
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
