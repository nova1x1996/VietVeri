import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VerifiedDetail from "@/components/VerifiedDetail";

const prisma = new PrismaClient();

export default async function VerifiedDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  const entity = await prisma.entityInfo.findUnique({
    where: { entity_url_suffix: resolvedParams.slug },
    include: {
      area: true,
      bank_info: {
        include: { bank_list: true }
      },
      verification_info: true,
      authorised_person: true
    }
  });

  if (!entity || entity.status !== 'approved') {
    notFound();
  }

  // Parse ảnh thực địa nếu là mảng JSON
  let verifImages = [];
  if (entity.verification_image) {
    if (entity.verification_image.startsWith('[')) {
      try {
        verifImages = JSON.parse(entity.verification_image);
      } catch (e) {
        verifImages = [entity.verification_image];
      }
    } else {
      verifImages = [entity.verification_image];
    }
  }

  // Format Date DD/MM/YYYY
  const vDate = entity.verification_date ? new Date(entity.verification_date) : null;
  const formattedDate = vDate ? `${vDate.getDate().toString().padStart(2, '0')}/${(vDate.getMonth() + 1).toString().padStart(2, '0')}/${vDate.getFullYear()}` : 'Đang cập nhật';

  const payload = {
    name: entity.entity_name,
    address: entity.entity_address,
    location: entity.area?.area_name,
    mapLink: entity.google_map_link,
    facebookLink: entity.facebook_link,
    phoneContact: entity.zalo_contact_number,
    verificationDate: formattedDate,
    images: verifImages,
    // Bank
    bankAccount: entity.bank_info?.bank_account_number,
    bankHolder: entity.bank_info?.bank_account_holder_name,
    bankName: entity.bank_info?.bank_list?.bank_full_name,
    bankShort: entity.bank_info?.bank_list?.bank_short_name,
    // Papers
    hasBusinessReg: !!entity.verification_info?.business_reg_number || !!entity.verification_info?.busines_reg_doc,
    hasEnterpriseReg: !!entity.verification_info?.busines_reg_doc,
    hasIdCard: !!entity.authorised_person?.id_image || !!entity.authorised_person?.id_number,
    hasAgreement: !!entity.agreement_doc || !!entity.authorised_person?.auth_agreement_doc,
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center bg-[#ffffff] min-h-screen pt-36 pb-24">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-8">
          <VerifiedDetail data={payload} />
        </div>
      </main>
      <Footer />
    </>
  );
}
