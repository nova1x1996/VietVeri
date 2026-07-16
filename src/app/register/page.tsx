import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full items-center">
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}
