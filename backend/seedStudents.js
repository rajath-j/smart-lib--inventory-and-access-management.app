const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient({});

const students = [
  { id: '4MH24CS120', name: 'PUNITH K S', email: '4MH24CS120@example.com' },
  { id: '4MH24CS121', name: 'PUNYA B N', email: '4MH24CS121@example.com' },
  { id: '4MH24CS122', name: 'RAHUL K M', email: '4MH24CS122@example.com' },
  { id: '4MH24CS123', name: 'RAJATH J', email: '4MH24CS123@example.com' },
  { id: '4MH24CS124', name: 'RAJATH SHIVA R', email: '4MH24CS124@example.com' },
  { id: '4MH24CS125', name: 'RAJATH U', email: '4MH24CS125@example.com' },
  { id: '4MH24CS126', name: 'RAJENDRA K S', email: '4MH24CS126@example.com' },
  { id: '4MH24CS127', name: 'RAKESH R', email: '4MH24CS127@example.com' },
  { id: '4MH24CS128', name: 'RAKSHA P', email: '4MH24CS128@example.com' },
  { id: '4MH24CS129', name: 'RAMDHANU MUKHERJEE', email: '4MH24CS129@example.com' },
  { id: '4MH24CS130', name: 'RAMYA MOHAN H M', email: '4MH24CS130@example.com' },
  { id: '4MH24CS131', name: 'ROHAN GOWDA', email: '4MH24CS131@example.com' },
  { id: '4MH24CS132', name: 'SAGAR S L', email: '4MH24CS132@example.com' },
  { id: '4MH24CS133', name: 'SAHANA H M', email: '4MH24CS133@example.com' },
  { id: '4MH24CS134', name: 'SAMAHITH A', email: '4MH24CS134@example.com' },
  { id: '4MH24CS135', name: 'SAMARTHA S', email: '4MH24CS135@example.com' },
  { id: '4MH24CS136', name: 'SAMEEKSHA S', email: '4MH24CS136@example.com' }
];

async function seed() {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('password123', salt);

  for (const student of students) {
    try {
      await prisma.user.upsert({
        where: { email: student.email },
        update: {},
        create: {
          fullName: student.name,
          email: student.email,
          password: hashedPassword,
          role: 'STUDENT',
          usn: student.id
        }
      });
      console.log(`Added student: ${student.name} (${student.id})`);
    } catch (err) {
      console.log(`Failed to add ${student.name}:`, err.message);
    }
  }
  console.log('Seeding complete!');
  process.exit(0);
}
seed();
