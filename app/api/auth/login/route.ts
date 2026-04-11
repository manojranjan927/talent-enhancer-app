import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { loginWithCredentials, setSessionCookie } from "@/lib/auth";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid login payload" }, { status: 400 });
    }

    const user = await loginWithCredentials(parsed.data.email, parsed.data.password);
    if (!user) {
      return NextResponse.json({ message: "Incorrect email or password" }, { status: 401 });
    }

    await setSessionCookie(user);
    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Login failed" }, { status: 500 });
  }
}
