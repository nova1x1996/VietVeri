import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VerifiedPlaces from "@/components/VerifiedPlaces";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function VerifiedPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const resolvedParams = await searchParams;
  const page = parseInt(resolvedParams.page || '1', 10);
  const pageSize = 6;
  const skip = (page - 1) * pageSize;

  const [totalCount, verifiedEntities] = await Promise.all([
    prisma.entityInfo.count({ where: { status: 'approved' } }),
    prisma.entityInfo.findMany({
      where: { status: 'approved' },
      include: { area: true },
      orderBy: { id: 'desc' },
      skip: skip,
      take: pageSize
    })
  ]);

  const totalPages = Math.ceil(totalCount / pageSize);

  const places = verifiedEntities.map(entity => ({
    id: entity.id,
    name: entity.entity_name,
    location: entity.area?.area_name || 'Đang cập nhật',
    rating: (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1), // Fake rating từ 4.5 - 5.0 cho đẹp
    image: entity.verification_image || null,
    suffix: entity.entity_url_suffix || null
  }));

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <VerifiedPlaces initialPlaces={places} currentPage={page} totalPages={totalPages} />
      </main>
      <Footer />
    </>
  );
}
