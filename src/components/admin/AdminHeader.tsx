'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';

export default function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  
  let pageTitle = 'Tổng quan';
  if (pathname?.includes('/entities')) {
    pageTitle = 'Quản lý cơ sở';
  } else if (pathname?.includes('/staff')) {
    pageTitle = 'Quản lý nhân viên';
  }

  return (
    <header className="h-[88px] bg-white flex items-center justify-between px-10 shrink-0 border-b border-gray-100 shadow-sm z-10">
      <h1 className="text-[22px] font-extrabold text-[#111111]">{pageTitle}</h1>

      <div className="flex items-center">
        {pathname?.includes('/staff') && (
          <button 
            onClick={() => router.push('?action=create')}
            className="flex items-center gap-2 bg-[#175A40] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#11422f] transition-colors shadow-sm text-[15px]"
          >
            <Plus className="w-5 h-5" />
            <span>Tạo nhân viên</span>
          </button>
        )}
      </div>
    </header>
  );
}
