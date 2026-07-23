'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Home, Users, CheckCircle2 } from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: 'Tổng quan',
      href: '/admin',
      icon: LayoutDashboard,
      active: pathname === '/admin'
    },
    {
      name: 'Quản lý cơ sở',
      href: '/admin/entities',
      icon: Home,
      active: pathname?.startsWith('/admin/entities')
    },
    {
      name: 'Quản lý nhân viên',
      href: '/admin/staff',
      icon: Users,
      active: pathname?.startsWith('/admin/staff')
    }
  ];

  return (
    <aside className="w-64 bg-[#0F2922] text-white flex flex-col h-full shrink-0 overflow-y-auto hidden md:flex">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-8 font-extrabold text-2xl tracking-tight">
        <CheckCircle2 className="w-6 h-6 text-[#22C55E] shrink-0" />
        <div className="flex items-baseline gap-1">
          <span className="text-white">Ok</span>
          <span className="text-[#22C55E]">Pay</span>
          <span className="text-[#22C55E] text-sm font-medium tracking-normal italic ml-1 opacity-80">admin</span>
        </div>
      </div>

      {/* User Profile Info */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#175A40] flex items-center justify-center font-bold text-sm shrink-0">
          QT
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Quản trị viên</span>
          <span className="text-[11px] text-gray-400">admin@okpay.vn</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex flex-col gap-1 px-4 pb-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link 
              key={item.name}
              href={item.href} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors group ${
                item.active 
                  ? 'bg-[#175A40] text-white font-semibold' 
                  : 'text-gray-300 hover:bg-[#153B31]'
              } ${item.name === 'Quản lý cơ sở' ? 'mt-2' : ''}`}
            >
              <Icon className={`w-5 h-5 shrink-0 transition-colors ${item.active ? 'text-white' : 'group-hover:text-white'}`} />
              <span className={`transition-colors ${item.active ? 'text-white' : 'group-hover:text-white'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
