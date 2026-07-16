import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import HowWeVerify from "@/components/HowWeVerify";
import OfficialValue from "@/components/OfficialValue";
import CustomerGuide from "@/components/CustomerGuide";
import CtaOwner from "@/components/CtaOwner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <Hero />
        <WhyUs />
        <HowWeVerify />
        <OfficialValue />
        <CustomerGuide />
        <CtaOwner />
      </main>
      <Footer />
    </>
  );
}
