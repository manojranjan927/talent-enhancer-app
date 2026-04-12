"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const demoAccounts = [
  { role: "Admin", email: "admin@talentenhancer.in", password: "admin@12345" },
  { role: "Teacher", email: "teacher@talentenhancer.in", password: "teacher@12345" },
  { role: "Student", email: "student@talentenhancer.in", password: "student@12345" },
  { role: "Parent", email: "parent@talentenhancer.in", password: "parent@12345" }
];

export function LoginForm() {
  const [email, setEmail] = useState("teacher@talentenhancer.in");
  const [password, setPassword] = useState("teacher@12345");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({ message: "Login failed" }));
      setError(data.message ?? "Login failed");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">Email</label>
          <input
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">Password</label>
          <div className="relative">
            <input
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400 pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="mt-2 text-right">
            <a href="/forgot-password" className="text-sm text-brand-600 hover:text-brand-700 transition">
              Forgot password?
            </a>
          </div>
        </div>
        {error ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
        <button
          disabled={loading}
          className="w-full rounded-2xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="space-y-2">
        <div className="text-sm font-medium text-zinc-700">Demo accounts</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {demoAccounts.map((account) => (
            <button
              key={account.role}
              type="button"
              onClick={() => {
                setEmail(account.email);
                setPassword(account.password);
                setShowPassword(false);
              }}
              className="rounded-2xl border border-zinc-200 p-3 text-left transition hover:border-brand-300 hover:bg-brand-50"
            >
              <div className="font-medium">{account.role}</div>
              <div className="text-sm text-zinc-500">{account.email}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
