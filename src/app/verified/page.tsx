import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VerifiedPlaces from "@/components/VerifiedPlaces";

export default function VerifiedPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <VerifiedPlaces />
      </main>
      <Footer />
    </>
  );
}
