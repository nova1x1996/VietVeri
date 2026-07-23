import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Helper hàm chuyển đổi DD/MM/YYYY sang Date
function parseDate(dateStr: string) {
  if (!dateStr) return null;
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return new Date(`${year}-${month}-${day}T00:00:00.000Z`);
  }
  return null;
}

// Hàm sinh 6 số random
function generate6Digits() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Auto generate 6 digit unique entity_code
    let uniqueCode = '';
    let isUnique = false;
    while (!isUnique) {
      uniqueCode = generate6Digits();
      const exist = await prisma.entityInfo.findUnique({
        where: { entity_code: uniqueCode }
      });
      if (!exist) {
        isUnique = true;
      }
    }

    // Nhận ID phân loại và khu vực từ Form
    const typeId = body.entity_type_id ? parseInt(body.entity_type_id) : 1;
    const areaId = body.area_id ? parseInt(body.area_id) : 1;

    // Lưu vào database
    const newEntity = await prisma.entityInfo.create({
      data: {
        entity_name: body.entity_name,
        entity_code: uniqueCode,
        entity_address: body.entity_address,
        google_map_link: body.google_map_link || null,
        facebook_link: body.facebook_link || null,
        zalo_contact_number: body.zalo_contact_number || null,
        verification_image: body.verification_image || null,
        entity_url_suffix: body.entity_url_suffix || null,
        verification_date: parseDate(body.verification_date),
        expiration_date: parseDate(body.expiration_date),
        agreement_doc: body.agreement_doc || null,
        other_doc: body.other_doc || null,
        status: body.status || 'pending_verification',

        // Required relations
        entity_type_id: typeId,
        area_id: areaId,

        // Optional Relations
        staff_info_id: body.staff_info_id ? parseInt(body.staff_info_id) : null,

        // Lưu thông tin người uỷ quyền thông qua Nested Write
        authorised_person: (body.auth_full_name || body.auth_id_number) ? {
          create: {
            full_name: body.auth_full_name || '',
            id_number: body.auth_id_number || '',
            phone_number: body.auth_phone_number || null,
            email: body.auth_email || null,
            id_image: body.auth_id_image_url || null,
            authorised_person_image: body.auth_person_image_url || null,
            auth_agreement_doc: body.auth_agreement_doc_url || null
          }
        } : undefined,

        // Lưu thông tin yêu cầu thay đổi (CriticalInfo) thông qua Nested Write
        critical_info: (body.critical_email || body.critical_phone) ? {
          create: {
            email: body.critical_email || '',
            phone_number: body.critical_phone || ''
          }
        } : undefined,

        // Lưu thông tin kinh doanh (VerificationInfo)
        verification_info: (body.business_name || body.business_reg_number) ? {
          create: {
            business_name: body.business_name || '',
            business_reg_number: body.business_reg_number || '',
            busines_reg_doc: body.busines_reg_doc_url || null,
            other_docs: body.business_other_docs_url || null
          }
        } : undefined,

        // Lưu thông tin Ngân hàng
        bank_info: (body.bank_list_id || body.bank_account_number) ? {
          create: {
            bank_list_id: body.bank_list_id ? parseInt(body.bank_list_id) : null,
            bank_account_number: body.bank_account_number || '',
            bank_account_holder_name: body.bank_account_holder_name || ''
          }
        } : undefined
      }
    });

    return NextResponse.json({ success: true, data: newEntity });

  } catch (error: any) {
    console.error("Lỗi khi tạo cơ sở:", error);
    return NextResponse.json({ success: false, message: "Lỗi server khi tạo cơ sở", error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const entities = await prisma.entityInfo.findMany({
      include: {
        area: true,
        staff_info: true
      },
      orderBy: {
        id: 'desc'
      }
    });
    return NextResponse.json({ success: true, data: entities });
  } catch (error: any) {
    console.error("Lỗi khi lấy danh sách cơ sở:", error);
    return NextResponse.json({ success: false, message: "Lỗi server" }, { status: 500 });
  }
}
