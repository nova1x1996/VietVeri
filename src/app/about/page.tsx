import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <About />
      </main>
      <Footer />
    </>
  );
}
