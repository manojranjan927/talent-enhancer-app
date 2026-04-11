import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user || (user.role !== 'ADMIN' && user.role !== 'TEACHER')) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    metrics: {
      attendanceRate: 92,
      averageQuizScore: 78,
      homeworkCompletion: 87,
      monthlyActiveUsers: 1284,
    },
    status: 'ok'
  });
}
