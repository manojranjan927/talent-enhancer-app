export type DashboardSummary = {
  stats: Array<{ label: string; value: string; hint?: string }>;
  highlights: Array<{ title: string; subtitle: string; meta?: string }>;
  materials: Array<{ title: string; className: string; size?: string }>;
  attendance?: Array<{ date: string; status: string; className: string }>;
  quizAttempts?: Array<{ title: string; score: string; date: string }>;
};
