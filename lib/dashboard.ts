import { Role } from "@prisma/client";
import { format } from "date-fns";
import { prisma } from "@/lib/prisma";
import type { DashboardSummary } from "@/lib/types";

export async function getDashboardSummary(userId: string, role: Role): Promise<DashboardSummary> {
  if (role === "ADMIN") {
    const [students, teachers, classes, quizzes] = await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "TEACHER" } }),
      prisma.classRoom.count(),
      prisma.quiz.count()
    ]);

    const latestMaterials = await prisma.material.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { classRoom: true }
    });

    return {
      stats: [
        { label: "Total Students", value: String(students) },
        { label: "Teachers", value: String(teachers) },
        { label: "Active Classes", value: String(classes) },
        { label: "Quizzes", value: String(quizzes) }
      ],
      highlights: latestMaterials.map((m) => ({
        title: m.title,
        subtitle: m.classRoom.title,
        meta: format(m.createdAt, "dd MMM yyyy")
      })),
      materials: latestMaterials.map((m) => ({
        title: m.title,
        className: m.classRoom.title,
        size: m.sizeLabel ?? undefined
      }))
    };
  }

  if (role === "TEACHER") {
    const teacher = await prisma.teacherProfile.findUnique({
      where: { userId },
      include: {
        classes: {
          include: {
            materials: true,
            quizzes: true
          }
        }
      }
    });

    if (!teacher) throw new Error("Teacher profile not found");

    const totalStudents = await prisma.enrollment.count({
      where: {
        classRoom: {
          teacherId: teacher.id
        }
      }
    });

    const materials = teacher.classes.flatMap((c) => c.materials.map((m) => ({ title: m.title, className: c.title, size: m.sizeLabel ?? undefined })));
    const highlights = teacher.classes.map((c) => ({
      title: c.title,
      subtitle: `${c.subject} • ${c.schedule}`,
      meta: c.isLive ? "Live class enabled" : "Scheduled"
    }));

    return {
      stats: [
        { label: "My Students", value: String(totalStudents) },
        { label: "Classes", value: String(teacher.classes.length) },
        { label: "Materials", value: String(materials.length) },
        { label: "Quizzes", value: String(teacher.classes.reduce((sum, c) => sum + c.quizzes.length, 0)) }
      ],
      highlights,
      materials
    };
  }

  if (role === "STUDENT") {
    const student = await prisma.studentProfile.findUnique({
      where: { userId },
      include: {
        enrollments: {
          include: {
            classRoom: {
              include: {
                materials: true,
                quizzes: {
                  include: {
                    attempts: {
                      where: { userId }
                    }
                  }
                }
              }
            }
          }
        },
        attendanceLog: {
          take: 5,
          orderBy: { date: "desc" },
          include: { classRoom: true }
        }
      }
    });

    if (!student) throw new Error("Student profile not found");

    const classes = student.enrollments.map((e) => e.classRoom);
    const materials = classes.flatMap((c) => c.materials.map((m) => ({ title: m.title, className: c.title, size: m.sizeLabel ?? undefined })));
    const attempts = classes.flatMap((c) =>
      c.quizzes.flatMap((q) =>
        q.attempts.map((a) => ({
          title: q.title,
          score: `${a.score}/${q.totalMarks}`,
          date: format(a.submittedAt, "dd MMM")
        }))
      )
    );

    return {
      stats: [
        { label: "Classes", value: String(classes.length) },
        { label: "Attendance", value: `${student.attendance}%` },
        { label: "Average Score", value: `${student.averageScore}%` },
        { label: "Study Streak", value: `${student.streakDays} days` }
      ],
      highlights: classes.map((c) => ({
        title: c.title,
        subtitle: `${c.subject} • ${c.schedule}`,
        meta: c.isLive ? "Live now" : "Scheduled"
      })),
      materials,
      attendance: student.attendanceLog.map((a) => ({
        date: format(a.date, "dd MMM"),
        status: a.status,
        className: a.classRoom.title
      })),
      quizAttempts: attempts
    };
  }

  const links = await prisma.parentStudent.findMany({
    where: { parentId: userId },
    include: {
      student: {
        include: {
          user: true,
          enrollments: { include: { classRoom: true } },
          attendanceLog: { take: 5, orderBy: { date: "desc" }, include: { classRoom: true } }
        }
      }
    }
  });

  const child = links[0]?.student;
  if (!child) throw new Error("Linked student not found");

  return {
    stats: [
      { label: "Child", value: child.user.name },
      { label: "Grade", value: child.grade },
      { label: "Attendance", value: `${child.attendance}%` },
      { label: "Average Score", value: `${child.averageScore}%` }
    ],
    highlights: child.enrollments.map((e) => ({
      title: e.classRoom.title,
      subtitle: `${e.classRoom.subject} • ${e.classRoom.schedule}`,
      meta: e.classRoom.isLive ? "Live enabled" : "Scheduled"
    })),
    materials: [],
    attendance: child.attendanceLog.map((a) => ({
      date: format(a.date, "dd MMM"),
      status: a.status,
      className: a.classRoom.title
    }))
  };
}
