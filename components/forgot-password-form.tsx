"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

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

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to process request");
        setLoading(false);
        return;
      }

      setMessage("Check your email for password reset instructions!");
      setEmail("");

      // If in demo mode, show reset link
      if (data.resetLink) {
        setMessage(
          <>
            <div>Reset link generated:</div>
            <a href={data.resetLink} className="text-brand-600 underline break-all text-xs">
              {data.resetLink}
            </a>
          </>
        );
      }

      setTimeout(() => {
        router.push("/login");
      }, 5000);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    }
    setLoading(false);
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
        {message ? (
          <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">
            {typeof message === "string" ? message : message}
          </div>
        ) : null}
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
