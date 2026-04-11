import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MaterialType } from "@prisma/client";

const schema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  type: z.nativeEnum(MaterialType),
  url: z.string().url(),
  sizeLabel: z.string().optional(),
  classId: z.string().min(1)
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const materials = await prisma.material.findMany({
    take: 20,
    orderBy: { createdAt: "desc" },
    include: { classRoom: true }
  });

  return NextResponse.json(materials);
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== "TEACHER") {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid material payload" }, { status: 400 });
  }

  const material = await prisma.material.create({
    data: {
      ...parsed.data,
      uploadedById: user.id
    }
  });

  return NextResponse.json(material, { status: 201 });
}
