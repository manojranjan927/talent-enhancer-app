import { PrismaClient, Role, MaterialType, AttendanceStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function hashPassword(raw: string) {
  return bcrypt.hash(raw, 12);
}

async function main() {
  await prisma.quizAttempt.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.material.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.classRoom.deleteMany();
  await prisma.parentStudent.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.teacherProfile.deleteMany();
  await prisma.user.deleteMany();

  const [adminHash, teacherHash, studentHash, parentHash] = await Promise.all([
    hashPassword(process.env.SEED_ADMIN_PASSWORD ?? "Admin@12345"),
    hashPassword(process.env.SEED_TEACHER_PASSWORD ?? "Teacher@12345"),
    hashPassword(process.env.SEED_STUDENT_PASSWORD ?? "Student@12345"),
    hashPassword(process.env.SEED_PARENT_PASSWORD ?? "Parent@12345")
  ]);

  const admin = await prisma.user.create({
    data: {
      name: "Platform Admin",
      email: "admin@talentenhancer.in",
      passwordHash: adminHash,
      role: Role.ADMIN
    }
  });

  const teacher = await prisma.user.create({
    data: {
      name: "Ms. Patel",
      email: "teacher@talentenhancer.in",
      passwordHash: teacherHash,
      role: Role.TEACHER,
      teacherProfile: {
        create: {
          department: "Science",
          designation: "Senior Teacher"
        }
      }
    },
    include: { teacherProfile: true }
  });

  const student = await prisma.user.create({
    data: {
      name: "Arjun Sharma",
      email: "student@talentenhancer.in",
      passwordHash: studentHash,
      role: Role.STUDENT,
      studentProfile: {
        create: {
          grade: "Class XI",
          section: "A",
          attendance: 92,
          averageScore: 78,
          streakDays: 8
        }
      }
    },
    include: { studentProfile: true }
  });

  const parent = await prisma.user.create({
    data: {
      name: "Ritika Roy",
      email: "parent@talentenhancer.in",
      passwordHash: parentHash,
      role: Role.PARENT
    }
  });

  await prisma.parentStudent.create({
    data: {
      parentId: parent.id,
      studentId: student.studentProfile!.id
    }
  });

  const physics = await prisma.classRoom.create({
    data: {
      title: "Class XI Physics",
      subject: "Physics",
      grade: "Class XI",
      schedule: "Mon, Wed, Fri • 10:00 AM",
      teacherId: teacher.teacherProfile!.id,
      isLive: true
    }
  });

  const math = await prisma.classRoom.create({
    data: {
      title: "Class X Mathematics",
      subject: "Mathematics",
      grade: "Class X",
      schedule: "Tue, Thu • 12:00 PM",
      teacherId: teacher.teacherProfile!.id,
      isLive: false
    }
  });

  await prisma.enrollment.create({
    data: {
      classId: physics.id,
      studentId: student.studentProfile!.id
    }
  });

  await prisma.material.createMany({
    data: [
      {
        title: "Newton's Laws — Complete Notes",
        description: "Teacher notes with solved examples",
        type: MaterialType.PDF,
        url: "https://example.com/materials/newton-laws.pdf",
        sizeLabel: "2.1 MB",
        classId: physics.id,
        uploadedById: teacher.id
      },
      {
        title: "Quadratic Equations — Practice Sheet",
        description: "Printable worksheet",
        type: MaterialType.PDF,
        url: "https://example.com/materials/quadratics.pdf",
        sizeLabel: "1.4 MB",
        classId: math.id,
        uploadedById: teacher.id
      }
    ]
  });

  const quiz = await prisma.quiz.create({
    data: {
      title: "Newton's Laws Quiz",
      subject: "Physics",
      classId: physics.id,
      teacherId: teacher.teacherProfile!.id,
      totalMarks: 10,
      published: true,
      questions: {
        create: [
          {
            question: "What is Newton's first law about?",
            optionA: "Energy",
            optionB: "Inertia",
            optionC: "Heat",
            optionD: "Magnetism",
            answer: "B",
            marks: 2
          },
          {
            question: "What is the unit of force?",
            optionA: "Joule",
            optionB: "Pascal",
            optionC: "Newton",
            optionD: "Watt",
            answer: "C",
            marks: 2
          }
        ]
      }
    }
  });

  await prisma.quizAttempt.create({
    data: {
      quizId: quiz.id,
      userId: student.id,
      score: 8
    }
  });

  await prisma.attendance.createMany({
    data: [
      {
        classId: physics.id,
        studentId: student.studentProfile!.id,
        status: AttendanceStatus.PRESENT
      },
      {
        classId: math.id,
        studentId: student.studentProfile!.id,
        status: AttendanceStatus.LATE
      }
    ]
  });

  console.log("Seed complete");
  console.log({
    admin: "admin@talentenhancer.in / Admin@12345",
    teacher: "teacher@talentenhancer.in / Teacher@12345",
    student: "student@talentenhancer.in / Student@12345",
    parent: "parent@talentenhancer.in / Parent@12345"
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
