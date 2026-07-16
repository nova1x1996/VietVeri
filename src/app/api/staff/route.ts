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
