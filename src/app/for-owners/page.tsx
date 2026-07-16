import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ForOwners from "@/components/ForOwners";

export default function ForOwnersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <ForOwners />
      </main>
      <Footer />
    </>
  );
}
