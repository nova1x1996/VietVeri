'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell } from 'lucide-react';

export default function AdminHeader() {
  const pathname = usePathname();
  
  // Logic đơn giản để lấy tiêu đề dựa trên URL
  let pageTitle = 'Tổng quan';
  if (pathname?.includes('/entities')) {
    pageTitle = 'Quản lý cơ sở';
  } else if (pathname?.includes('/staff')) {
    pageTitle = 'Quản lý nhân viên';
  }

  return (
    <header className="h-20 bg-white flex items-center justify-between px-8 shrink-0 border-b border-gray-100">
      <h1 className="text-[20px] font-extrabold text-gray-900">{pageTitle}</h1>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm cơ sở, tài khoản, báo cáo..."
            className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary w-64 md:w-[350px] shadow-sm"
          />
        </div>
        <button className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 relative shadow-sm">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}
