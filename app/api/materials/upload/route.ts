import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    
    if (!user || (user.role !== "TEACHER" && user.role !== "ADMIN")) {
      return NextResponse.json(
        { message: "Only teachers and admins can upload materials" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const classId = formData.get("classId") as string;
    const file = formData.get("file") as File;

    if (!title || !classId) {
      return NextResponse.json(
        { message: "Title and class name are required" },
        { status: 400 }
      );
    }

    let fileSize = "0";
    let fileType = "LINK";

    if (file) {
      const fileBuffer = await file.arrayBuffer();
      const fileSizeInMB = (fileBuffer.byteLength / 1024 / 1024).toFixed(2);
      fileSize = `${fileSizeInMB} MB`;

      // Determine file type
      const fileName = file.name.toLowerCase();
      if (fileName.endsWith(".pdf")) fileType = "PDF";
      else if (fileName.endsWith(".mp4") || fileName.endsWith(".mov")) fileType = "VIDEO";
      else if (fileName.endsWith(".ppt") || fileName.endsWith(".pptx")) fileType = "PPT";
      else if (fileName.endsWith(".doc") || fileName.endsWith(".docx")) fileType = "DOC";
    }

    // Get or create classroom
    let classroom = await prisma.classRoom.findFirst({
      where: {
        title: classId
      }
    });

    if (!classroom) {
      // If teacher, create class for them
      if (user.role === "TEACHER") {
        const teacher = await prisma.teacherProfile.findUnique({
          where: { userId: user.id }
        });

        if (teacher) {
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
      }

      // If still no classroom, create a default one
      if (!classroom) {
        const defaultTeacher = await prisma.teacherProfile.findFirst();
        if (defaultTeacher) {
          classroom = await prisma.classRoom.create({
            data: {
              title: classId,
              subject: "General",
              grade: "10",
              schedule: "Daily",
              teacherId: defaultTeacher.id
            }
          });
        }
      }
    }

    if (!classroom) {
      return NextResponse.json(
        { message: "Could not create classroom" },
        { status: 400 }
      );
    }

    // Create material record
    const material = await prisma.material.create({
      data: {
        title,
        description: description || "",
        type: fileType,
        url: file?.name || classId,
        sizeLabel: fileSize,
        classId: classroom.id,
        uploadedById: user.id
      },
      include: { classRoom: true }
    });

    return NextResponse.json(material, { status: 201 });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { message: "Upload failed: " + error.message },
      { status: 500 }
    );
  }
}
