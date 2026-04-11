const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('Creating tables...');
    
    // Create demo accounts
    const adminPassword = await bcrypt.hash('admin123', 10);
    const teacherPassword = await bcrypt.hash('teacher123', 10);
    const studentPassword = await bcrypt.hash('student123', 10);
    const parentPassword = await bcrypt.hash('parent123', 10);

    // Admin
    await prisma.user.upsert({
      where: { email: 'admin@talentenhancer.in' },
      update: {},
      create: {
        email: 'admin@talentenhancer.in',
        name: 'Admin',
        passwordHash: adminPassword,
        role: 'ADMIN',
      },
    });

    // Teacher
    await prisma.user.upsert({
      where: { email: 'teacher@talentenhancer.in' },
      update: {},
      create: {
        email: 'teacher@talentenhancer.in',
        name: 'Teacher',
        passwordHash: teacherPassword,
        role: 'TEACHER',
      },
    });

    // Student
    await prisma.user.upsert({
      where: { email: 'student@talentenhancer.in' },
      update: {},
      create: {
        email: 'student@talentenhancer.in',
        name: 'Student',
        passwordHash: studentPassword,
        role: 'STUDENT',
      },
    });

    // Parent
    await prisma.user.upsert({
      where: { email: 'parent@talentenhancer.in' },
      update: {},
      create: {
        email: 'parent@talentenhancer.in',
        name: 'Parent',
        passwordHash: parentPassword,
        role: 'PARENT',
      },
    });

    console.log('Demo accounts created successfully!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
