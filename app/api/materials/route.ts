import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const materials = await prisma.material.findMany({
      where: {
        uploadedById: user.id
      },
      include: {
        classRoom: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return NextResponse.json(materials);
  } catch (error: any) {
    console.error("Fetch error:", error);
    return NextResponse.json(
      { message: "Failed to fetch materials" },
      { status: 500 }
    );
  }
}
