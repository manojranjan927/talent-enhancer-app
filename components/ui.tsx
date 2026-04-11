import { ReactNode } from "react";
import clsx from "clsx";

export function Shell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100 text-zinc-900">{children}</div>;
}

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">{children}</div>;
}

export function Card({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={clsx("rounded-3xl border border-zinc-200 bg-white shadow-soft", className)}>{children}</div>;
}

export function StatCard({
  label,
  value,
  hint
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card className="p-4">
      <div className="text-sm text-zinc-500">{label}</div>
      <div className="mt-1 text-3xl font-semibold tracking-tight">{value}</div>
      {hint ? <div className="mt-1 text-xs text-zinc-500">{hint}</div> : null}
    </Card>
  );
}

export function SectionTitle({
  title,
  description
}: {
  title: string;
  description?: string;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {description ? <p className="text-sm text-zinc-500">{description}</p> : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "default"
}: {
  children: ReactNode;
  tone?: "default" | "success" | "muted";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tone === "default" && "bg-brand-50 text-brand-700",
        tone === "success" && "bg-emerald-50 text-emerald-700",
        tone === "muted" && "bg-zinc-100 text-zinc-700"
      )}
    >
      {children}
    </span>
  );
}
