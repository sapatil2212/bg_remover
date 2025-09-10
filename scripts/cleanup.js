import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const cutoff = new Date(Date.now() - 60 * 60 * 1000);
  const res = await prisma.processedImage.deleteMany({ where: { createdAt: { lt: cutoff } } });
  // eslint-disable-next-line no-console
  console.log(`Deleted ${res.count} old records`);
}

main().finally(async () => {
  await prisma.$disconnect();
});


