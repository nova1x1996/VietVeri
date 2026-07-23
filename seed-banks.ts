import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const banks = [
  { bank_full_name: 'Ngân hàng TMCP Ngoại thương Việt Nam', bank_short_name: 'Vietcombank' },
  { bank_full_name: 'Ngân hàng TMCP Công Thương Việt Nam', bank_short_name: 'VietinBank' },
  { bank_full_name: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam', bank_short_name: 'BIDV' },
  { bank_full_name: 'Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam', bank_short_name: 'Agribank' },
  { bank_full_name: 'Ngân hàng TMCP Kỹ thương Việt Nam', bank_short_name: 'Techcombank' },
  { bank_full_name: 'Ngân hàng TMCP Quân Đội', bank_short_name: 'MBBank' },
  { bank_full_name: 'Ngân hàng TMCP Á Châu', bank_short_name: 'ACB' },
  { bank_full_name: 'Ngân hàng TMCP Việt Nam Thịnh Vượng', bank_short_name: 'VPBank' },
  { bank_full_name: 'Ngân hàng TMCP Sài Gòn Thương Tín', bank_short_name: 'Sacombank' },
  { bank_full_name: 'Ngân hàng TMCP Tiên Phong', bank_short_name: 'TPBank' },
];

async function main() {
  console.log('Bắt đầu insert 10 ngân hàng...');
  for (const b of banks) {
    await prisma.bankList.create({ data: b });
  }
  console.log('Thành công!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
