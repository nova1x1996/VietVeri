import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-primary">
      <nav className="w-full flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight">
          <CheckCircle2 className="w-8 h-8 text-accent" />
          <span>Ok Pay</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-white/90">
          <Link href="/" className="hover:text-white transition-colors">Trang chủ</Link>
          <Link href="/verified" className="hover:text-white transition-colors">Cơ sở đã xác minh</Link>
          <Link href="/for-owners" className="hover:text-white transition-colors">Cho cơ sở</Link>
          <Link href="/about" className="hover:text-white transition-colors">Giới thiệu</Link>
          <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
        </div>

        <Link href="/register" className="bg-accent text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-accent/90 transition-colors shadow-sm">
          Đăng ký cơ sở
        </Link>
      </nav>
    </header>
  );
}
