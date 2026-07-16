import {
  LayoutDashboard,
  ClipboardList,
  MapPin,
  Home,
  Map,
  Users,
  Flag,
  AlertTriangle,
  UserCircle,
  Settings,
  CheckCircle2
} from 'lucide-react';
import Link from 'next/link';
import AdminHeader from '@/components/admin/AdminHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">

      {/* Sidebar */}
      <aside className="w-64 bg-[#0F2922] text-white flex flex-col h-full shrink-0 overflow-y-auto hidden md:flex">
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-8 font-extrabold text-2xl tracking-tight">
          <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
          <div className="flex items-baseline gap-1">
            <span className="text-white">Ok</span>
            <span className="text-accent">Pay</span>
            <span className="text-accent text-sm font-medium tracking-normal italic ml-1 opacity-80">admin</span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col gap-1 px-4 pb-8">

          <Link href="/admin" className="flex items-center gap-3 bg-[#175A40] text-white px-4 py-3 rounded-xl font-semibold transition-colors">
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            <span>Tổng quan</span>
          </Link>

          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2 px-4">
            Vận hành
          </div>

          <Link href="#" className="flex items-center justify-between text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <div className="flex items-center gap-3">
              <ClipboardList className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
              <span className="group-hover:text-white transition-colors">Đăng ký</span>
            </div>
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">8</span>
          </Link>

          <Link href="#" className="flex items-center justify-between text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
              <span className="group-hover:text-white transition-colors">Kiểm tra thực địa</span>
            </div>
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">3</span>
          </Link>

          <Link href="/admin/entities" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <Home className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Cơ sở</span>
          </Link>

          <Link href="#" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <Map className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Khu vực</span>
          </Link>

          <Link href="#" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <Users className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Nhân viên</span>
          </Link>

          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2 px-4">
            An toàn cộng đồng
          </div>

          <Link href="#" className="flex items-center justify-between text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <div className="flex items-center gap-3">
              <Flag className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
              <span className="group-hover:text-white transition-colors">Báo cáo lừa đảo</span>
            </div>
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">5</span>
          </Link>

          <Link href="#" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <AlertTriangle className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Danh sách cảnh báo</span>
          </Link>

          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2 px-4">
            Hệ thống
          </div>

          <Link href="#" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <UserCircle className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Người dùng</span>
          </Link>

          <Link href="#" className="flex items-center gap-3 text-gray-300 hover:bg-[#153B31] px-4 py-3 rounded-xl font-medium transition-colors group">
            <Settings className="w-5 h-5 shrink-0 group-hover:text-white transition-colors" />
            <span className="group-hover:text-white transition-colors">Cài đặt</span>
          </Link>

        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">

        {/* Header (Dynamic Title) */}
        <AdminHeader />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 pb-8">
          <div className="w-full h-full">
            {children}
          </div>
        </main>
      </div>

    </div>
  );
}
