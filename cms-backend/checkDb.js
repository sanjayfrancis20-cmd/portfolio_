const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('=== DB DUMP ===');
  console.log('--- HomeContent ---');
  console.log(JSON.stringify(await prisma.homeContent.findMany(), null, 2));
  console.log('--- Project ---');
  console.log(JSON.stringify(await prisma.project.findMany(), null, 2));
  console.log('--- Education ---');
  console.log(JSON.stringify(await prisma.education.findMany(), null, 2));
  console.log('--- Skill ---');
  console.log(JSON.stringify(await prisma.skill.findMany(), null, 2));
  console.log('--- AboutMe ---');
  console.log(JSON.stringify(await prisma.aboutMe.findMany(), null, 2));
  console.log('--- ContactInfo ---');
  console.log(JSON.stringify(await prisma.contactInfo.findMany(), null, 2));
}

main()
  .then(() => prisma.$disconnect())
  .catch(err => {
    console.error(err);
    prisma.$disconnect();
  });
