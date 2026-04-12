import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

async function handleLogout(request: NextRequest) {
  await clearSessionCookie();
  
  // Get the base URL from the request
  const baseUrl = request.headers.get("x-forwarded-proto") && request.headers.get("x-forwarded-host")
    ? `${request.headers.get("x-forwarded-proto")}://${request.headers.get("x-forwarded-host")}`
    : new URL(request.url).origin;
  
  return NextResponse.redirect(new URL("/login", baseUrl));
}

export async function POST(request: NextRequest) {
  return handleLogout(request);
}

export async function GET(request: NextRequest) {
  return handleLogout(request);
}
