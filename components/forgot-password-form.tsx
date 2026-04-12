"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    // In production, this would send a real password reset email
    // For now, we'll show a placeholder message
    
    if (!email.trim()) {
      setError("Please enter a valid email");
      setLoading(false);
      return;
    }

    // Simulate sending reset email
    setMessage("If an account exists with this email, you'll receive a password reset link shortly.");
    
    setTimeout(() => {
      router.push("/login");
    }, 3000);
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">Email Address</label>
          <input
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="admin@talentenhancer.in"
            required
          />
        </div>
        {error ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
        {message ? <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div> : null}
        <button
          disabled={loading}
          className="w-full rounded-2xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      <div className="text-center">
        <a href="/login" className="text-sm text-brand-600 hover:text-brand-700 transition">
          Back to login
        </a>
      </div>
    </div>
  );
}
