import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const staffs = await prisma.staffInfo.findMany({
      select: {
        id: true,
        staff_code: true,
        staff_name: true,
        staff_email: true,
        staff_phone_number: true,
        staff_area: true,
        creation_date: true,
      },
      orderBy: {
        creation_date: 'desc'
      }
    });

    return NextResponse.json({ success: true, data: staffs });
  } catch (error: any) {
    console.error('Lỗi khi lấy danh sách nhân viên:', error);
    return NextResponse.json({ success: false, message: 'Lỗi server' }, { status: 500 });
  }
}

// Hàm sinh mã nhân viên 4 số random
function generate4Digits() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Auto generate 4 digit unique staff_code
    let uniqueCode = '';
    let isUnique = false;
    while (!isUnique) {
      uniqueCode = generate4Digits();
      const exist = await prisma.staffInfo.findUnique({
        where: { staff_code: uniqueCode }
      });
      if (!exist) {
        isUnique = true;
      }
    }

    const newStaff = await prisma.staffInfo.create({
      data: {
        staff_code: uniqueCode,
        staff_name: body.staff_name,
        staff_email: body.staff_email,
        staff_pw: body.staff_pw || '123456', // Có thể băm sau
        staff_gender: body.staff_gender,
        staff_birthday: body.staff_birthday,
        staff_phone_number: body.staff_phone_number,
        staff_id_number: body.staff_id_number,
        staff_id_photo: body.staff_id_photo || null,
        staff_avatar_photo: body.staff_avatar_photo || null,
        staff_signed_document: body.staff_signed_document || null,
        staff_area: body.staff_area || '',
      }
    });

    return NextResponse.json({ success: true, data: newStaff });
  } catch (error: any) {
    console.error('Lỗi khi tạo nhân viên:', error);
    return NextResponse.json({ success: false, message: 'Lỗi server khi tạo nhân viên', error: error.message }, { status: 500 });
  }
}
