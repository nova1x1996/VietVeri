import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const [types, areas] = await Promise.all([
      prisma.entityType.findMany({ select: { id: true, type_name: true } }),
      prisma.area.findMany({ select: { id: true, area_name: true } })
    ]);

    return NextResponse.json({ success: true, data: { types, areas } });
  } catch (error: any) {
    console.error('Lỗi khi lấy metadata (types, areas):', error);
    return NextResponse.json({ success: false, message: 'Lỗi server' }, { status: 500 });
  }
}
