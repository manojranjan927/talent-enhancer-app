import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== "TEACHER") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const classId = formData.get("classId") as string;
    const file = formData.get("file") as File;

    if (!title || !classId) {
      return NextResponse.json(
        { message: "Title and class are required" },
        { status: 400 }
      );
    }

    // Get file size
    const fileBuffer = await file?.arrayBuffer();
    const fileSize = fileBuffer ? (fileBuffer.byteLength / 1024 / 1024).toFixed(2) : "0";

    // Get teacher profile
    const teacher = await prisma.teacherProfile.findUnique({
      where: { userId: user.id }
    });

    if (!teacher) {
      return NextResponse.json(
        { message: "Teacher profile not found" },
        { status: 400 }
      );
    }

    // Find or create class
    let classroom = await prisma.classRoom.findFirst({
      where: {
        title: classId,
        teacherId: teacher.id
      }
    });

    if (!classroom) {
      classroom = await prisma.classRoom.create({
        data: {
          title: classId,
          subject: "General",
          grade: "10",
          schedule: "Daily",
          teacherId: teacher.id
        }
      });
    }

    // Create material record
    const material = await prisma.material.create({
      data: {
        title,
        description,
        type: file?.type?.includes("video") ? "VIDEO" : 
               file?.type?.includes("pdf") ? "PDF" :
               file?.type?.includes("powerpoint") ? "PPT" : "DOC",
        url: file?.name || "file",
        sizeLabel: `${fileSize} MB`,
        classId: classroom.id,
        uploadedById: user.id
      },
      include: { classRoom: true }
    });

    return NextResponse.json(material, { status: 201 });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { message: "Upload failed", error: error.message },
      { status: 500 }
    );
  }
}
