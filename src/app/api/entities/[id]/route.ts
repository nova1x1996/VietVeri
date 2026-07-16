import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const entityId = parseInt(id);
    if (isNaN(entityId)) {
      return NextResponse.json({ success: false, message: "ID không hợp lệ" }, { status: 400 });
    }

    const entity = await prisma.entityInfo.findUnique({
      where: { id: entityId },
      include: {
        authorised_person: true,
        critical_info: true,
        bank_info: true,
        verification_info: true,
        area: true,
        staff_info: true,
        entity_type: true
      }
    });

    if (!entity) {
      return NextResponse.json({ success: false, message: "Không tìm thấy cơ sở" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: entity });
  } catch (error: any) {
    console.error("Lỗi khi lấy thông tin cơ sở:", error);
    return NextResponse.json({ success: false, message: "Lỗi server", error: error.message }, { status: 500 });
  }
}

// Hàm parse ngày tháng
function parseDate(dateStr: string) {
  if (!dateStr) return null;
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    // DD/MM/YYYY => YYYY-MM-DD
    return new Date(`${parts[2]}-${parts[1]}-${parts[0]}T00:00:00Z`);
  }
  return null;
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const entityId = parseInt(id);
    if (isNaN(entityId)) {
      return NextResponse.json({ success: false, message: "ID không hợp lệ" }, { status: 400 });
    }

    const body = await req.json();
    const typeId = body.entity_type_id ? parseInt(body.entity_type_id) : 1;
    const areaId = body.area_id ? parseInt(body.area_id) : 1;

    // Chuẩn bị data update
    const updateData: any = {
      entity_name: body.entity_name,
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
      entity_type_id: typeId,
      area_id: areaId,
      staff_info_id: body.staff_info_id ? parseInt(body.staff_info_id) : null
    };

    // Có status thì update
    if (body.status) {
      updateData.status = body.status;
    }

    // Update uỷ quyền
    if (body.auth_full_name || body.auth_id_number) {
      updateData.authorised_person = {
        upsert: {
          create: {
            full_name: body.auth_full_name || '',
            id_number: body.auth_id_number || '',
            phone_number: body.auth_phone_number || null,
            email: body.auth_email || null,
            id_image: body.auth_id_image_url || null,
            authorised_person_image: body.auth_person_image_url || null,
            auth_agreement_doc: body.auth_agreement_doc_url || null
          },
          update: {
            full_name: body.auth_full_name || '',
            id_number: body.auth_id_number || '',
            phone_number: body.auth_phone_number || null,
            email: body.auth_email || null,
            ...(body.auth_id_image_url ? { id_image: body.auth_id_image_url } : {}),
            ...(body.auth_person_image_url ? { authorised_person_image: body.auth_person_image_url } : {}),
            ...(body.auth_agreement_doc_url ? { auth_agreement_doc: body.auth_agreement_doc_url } : {})
          }
        }
      };
    }

    // Update critical
    if (body.critical_email || body.critical_phone) {
      updateData.critical_info = {
        upsert: {
          create: {
            email: body.critical_email || '',
            phone_number: body.critical_phone || ''
          },
          update: {
            email: body.critical_email || '',
            phone_number: body.critical_phone || ''
          }
        }
      };
    }

    // Update thông tin kinh doanh (VerificationInfo)
    if (body.business_name || body.business_reg_number) {
      updateData.verification_info = {
        upsert: {
          create: {
            business_name: body.business_name || '',
            business_reg_number: body.business_reg_number || '',
            busines_reg_doc: body.busines_reg_doc_url || null,
            other_docs: body.business_other_docs_url || null
          },
          update: {
            business_name: body.business_name || '',
            business_reg_number: body.business_reg_number || '',
            ...(body.busines_reg_doc_url ? { busines_reg_doc: body.busines_reg_doc_url } : {}),
            ...(body.business_other_docs_url ? { other_docs: body.business_other_docs_url } : {})
          }
        }
      };
    }

    const updatedEntity = await prisma.entityInfo.update({
      where: { id: entityId },
      data: updateData
    });

    return NextResponse.json({ success: true, data: updatedEntity });
  } catch (error: any) {
    console.error("Lỗi khi cập nhật cơ sở:", error);
    return NextResponse.json({ success: false, message: "Lỗi server khi cập nhật", error: error.message }, { status: 500 });
  }
}
