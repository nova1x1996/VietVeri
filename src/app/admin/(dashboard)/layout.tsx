
import AdminHeader from '@/components/admin/AdminHeader';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <AdminSidebar />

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
