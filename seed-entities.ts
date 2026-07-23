import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const mockImages = [
  "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
  "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
  "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80"
];

const mockPaper = "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80";

const fakeData = [
  { name: "Pine Hill Homestay", suffix: "pine-hill", account: "012 3456 789", holder: "NGUYEN VAN A", address: "12 Đường Vườn Đồi, Phường 8, Đà Lạt" },
  { name: "Mây Retreat", suffix: "may-retreat", account: "987 654 321", holder: "LE THI B", address: "Bản Cát Cát, Sa Pa, Lào Cai" },
  { name: "Biển Xanh Villa", suffix: "bien-xanh-villa", account: "111 222 333", holder: "TRAN VAN C", address: "Đường Trần Hưng Đạo, Dương Đông, Phú Quốc" },
  { name: "An Hội Garden", suffix: "an-hoi-garden", account: "444 555 666", holder: "PHAM THI D", address: "Nguyễn Phúc Chu, Minh An, Hội An" },
  { name: "Tràng An Bungalow", suffix: "trang-an", account: "777 888 999", holder: "HOANG VAN E", address: "Tràng An, Hoa Lư, Ninh Bình" },
  { name: "Sương Mai Homestay", suffix: "suong-mai", account: "000 111 222", holder: "VO THI F", address: "Hoàng Hoa Thám, Phường 10, Đà Lạt" },
  { name: "Nắng Ban Mai Hotel", suffix: "nang-ban-mai", account: "333 444 555", holder: "NGUYEN THI G", address: "Tả Van, Sa Pa, Lào Cai" },
  { name: "Gió Biển Resort", suffix: "gio-bien", account: "666 777 888", holder: "LE VAN H", address: "Bãi Trường, Phú Quốc, Kiên Giang" },
  { name: "Phố Cổ Homestay", suffix: "pho-co", account: "999 000 111", holder: "TRAN THI I", address: "Bạch Đằng, Phường Minh An, Hội An" },
  { name: "Cúc Phương Retreat", suffix: "cuc-phuong", account: "222 333 444", holder: "PHAM VAN K", address: "VQG Cúc Phương, Nho Quan, Ninh Bình" },
];

async function main() {
  console.log("Xoá dữ liệu cũ...");
  await prisma.bankInfo.deleteMany();
  await prisma.verificationInfo.deleteMany();
  await prisma.authorisedPerson.deleteMany();
  await prisma.criticalInfo.deleteMany();
  await prisma.entityInfo.deleteMany();

  // Load khoá ngoại có sẵn
  const areas = await prisma.area.findMany();
  const types = await prisma.entityType.findMany();
  const banks = await prisma.bankList.findMany();
  
  if (areas.length === 0 || types.length === 0 || banks.length === 0) {
    console.error("LỖI: Chưa có dữ liệu Area, EntityType hoặc BankList. Hãy kiểm tra lại!");
    return;
  }

  console.log("Đang seed 10 homestay mới...");

  for (let i = 0; i < fakeData.length; i++) {
    const d = fakeData[i];
    
    // Pick random khoá ngoại an toàn
    const typeId = types[0].id; // Lấy type đầu tiên
    const areaId = areas[i % areas.length].id; // Phân bổ đều cho các khu vực
    const bankId = banks[i % banks.length].id; // Phân bổ đều các ngân hàng

    await prisma.entityInfo.create({
      data: {
        entity_name: d.name,
        entity_code: (100000 + i).toString(),
        entity_url_suffix: d.suffix,
        entity_address: d.address,
        google_map_link: "https://maps.google.com",
        status: "approved",
        entity_type_id: typeId,
        area_id: areaId,
        verification_image: JSON.stringify(mockImages), // 3 ảnh
        verification_date: new Date(),
        agreement_doc: mockPaper, // Biên bản
        bank_info: {
          create: {
            bank_list_id: bankId,
            bank_account_number: d.account,
            bank_account_holder_name: d.holder,
          }
        },
        verification_info: {
          create: {
            business_name: d.name + " Company",
            business_reg_number: "031234567" + i,
            busines_reg_doc: mockPaper, // GPKD
          }
        },
        authorised_person: {
          create: {
            full_name: d.holder,
            id_number: "0012003405" + i,
            id_image: mockPaper, // CCCD
            auth_agreement_doc: mockPaper,
          }
        }
      }
    });
  }
  
  console.log("Seed 10 homestay thành công 100%!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
