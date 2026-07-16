import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';


const prisma = new PrismaClient({});

async function main() {
  console.log('Bắt đầu mồi dữ liệu (Seed Data)...');

  // 1. Tạo Role SUPER_ADMIN nếu chưa có
  const superAdminRole = await prisma.role.upsert({
    where: { role_name: 'SUPER_ADMIN' },
    update: {},
    create: {
      role_name: 'SUPER_ADMIN',
    },
  });

  console.log('Đã tạo/kiểm tra Role: SUPER_ADMIN');

  // 2. Tạo Tài khoản Admin mặc định
  const adminEmail = 'admin@okpay.vn';
  const plainPassword = 'Aaaa1234.';
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  // Upsert tài khoản
  const adminAccount = await prisma.staffInfo.upsert({
    where: { staff_email: adminEmail },
    update: {
      staff_pw: hashedPassword, // Cập nhật lại mật khẩu nếu lỡ bị đổi
    },
    create: {
      staff_code: '0001',
      staff_name: 'Super Admin',
      staff_email: adminEmail,
      staff_pw: hashedPassword,
    },
  });

  // 3. Gán quyền SUPER_ADMIN cho tài khoản này
  await prisma.staffRoleMapping.upsert({
    where: {
      staff_id_role_id: {
        staff_id: adminAccount.id,
        role_id: superAdminRole.id,
      },
    },
    update: {},
    create: {
      staff_id: adminAccount.id,
      role_id: superAdminRole.id,
    },
  });

  console.log(`Đã thiết lập tài khoản Admin thành công: ${adminEmail}`);
  console.log('Quá trình mồi dữ liệu hoàn tất!');
}

main()
  .catch((e) => {
    console.error('Lỗi khi seed dữ liệu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
