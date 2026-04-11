import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDashboardSummary } from "@/lib/dashboard";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const summary = await getDashboardSummary(user.id, user.role);
  return NextResponse.json(summary);
}
