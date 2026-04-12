import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

async function handleLogout() {
  await clearSessionCookie();
  return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
}

export async function POST() {
  return handleLogout();
}

export async function GET() {
  return handleLogout();
}
