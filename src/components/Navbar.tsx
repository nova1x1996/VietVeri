"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path);
  };

  const getLinkClasses = (path: string) => {
    const baseClasses = "transition-colors";
    const activeClasses = "text-accent font-extrabold";
    const inactiveClasses = "hover:text-white";
    
    return `${baseClasses} ${isActive(path) ? activeClasses : inactiveClasses}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-primary">
      <nav className="w-full flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight">
          <CheckCircle2 className="w-8 h-8 text-accent" />
          <span>Ok Pay</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-lg font-bold text-white/90">
          <Link href="/" className={getLinkClasses('/')}>Trang chủ</Link>
          <Link href="/verified" className={getLinkClasses('/verified')}>Cơ sở đã xác minh</Link>
          <Link href="/for-owners" className={getLinkClasses('/for-owners')}>Cho cơ sở</Link>
          <Link href="/about" className={getLinkClasses('/about')}>Giới thiệu</Link>
          <Link href="/faq" className={getLinkClasses('/faq')}>FAQ</Link>
        </div>

        <Link href="/register" className="bg-accent text-white px-6 py-2.5 rounded-full font-bold text-lg hover:bg-accent/90 transition-colors shadow-sm">
          Đăng ký cơ sở
        </Link>
      </nav>
    </header>
  );
}
