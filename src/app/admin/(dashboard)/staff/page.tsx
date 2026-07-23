'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import CreateStaffModal from '@/components/admin/CreateStaffModal';

function StaffContent() {
  const [staffs, setStaffs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const isCreateModalOpen = searchParams?.get('action') === 'create';

  // Mảng cứng Area mô phỏng (trong thực tế có thể gọi API)
  const areaMapping: Record<string, string> = {
    "1": "Đà Lạt",
    "2": "Sa Pa",
    "3": "Ninh Bình",
    "4": "Hà Nội",
    "5": "Hồ Chí Minh",
    "6": "Đà Nẵng"
  };

  useEffect(() => {
    fetch('/api/staff')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStaffs(data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getAreaNames = (areaStr: string | null) => {
    if (!areaStr) return '—';
    return areaStr.split(';').map(id => areaMapping[id] || `KV ${id}`).join(', ');
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <div className="flex flex-col h-full">

      {/* Main Content Box */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col">
        
        {/* Table Section */}
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-[#888888] font-semibold uppercase text-[11px] tracking-wider border-b border-gray-100">
                <th className="px-6 py-4">TÊN NHÂN VIÊN</th>
                <th className="px-6 py-4">KHU VỰC</th>
                <th className="px-6 py-4">SỐ ĐIỆN THOẠI</th>
                <th className="px-6 py-4">NGÀY SINH</th>
                <th className="px-6 py-4">NGÀY TẠO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : staffs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                    Chưa có nhân viên nào.
                  </td>
                </tr>
              ) : (
                staffs.map((staff) => (
                  <tr key={staff.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      {staff.staff_name} <span className="text-gray-400">({staff.staff_code})</span>
                    </td>
                    <td className="px-6 py-4">
                      {getAreaNames(staff.staff_area)}
                    </td>
                    <td className="px-6 py-4">
                      {staff.staff_phone_number || '—'}
                    </td>
                    <td className="px-6 py-4 text-gray-400 italic">
                      —
                    </td>
                    <td className="px-6 py-4">
                      {formatDate(staff.creation_date)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <CreateStaffModal isOpen={isCreateModalOpen} />
    </div>
  );
}

export default function StaffPage() {
  return (
    <Suspense fallback={<div className="p-8">Đang tải trang...</div>}>
      <StaffContent />
    </Suspense>
  );
}
