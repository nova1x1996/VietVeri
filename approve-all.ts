import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.entityInfo.updateMany({
    data: { status: 'approved' }
  });
  console.log(`Đã cập nhật trạng thái 'approved' cho ${result.count} cơ sở.`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
