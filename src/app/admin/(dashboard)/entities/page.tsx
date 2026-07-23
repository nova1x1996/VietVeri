'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import CreateEntityModal from '@/components/admin/CreateEntityModal';
import EditEntityModal from '@/components/admin/EditEntityModal';

export default function EntitiesPage() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [editEntityId, setEditEntityId] = useState<string | null>(null);
  const [entities, setEntities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const handleEdit = (id: string) => {
    setEditEntityId(id);
    setModalOpen(true);
  };

  const handleClose = () => {
    setEditEntityId(null);
    setModalOpen(false);
  };

  useEffect(() => {
    fetch('/api/entities')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEntities(data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return '--/--/----';
    const d = new Date(dateString);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_verification':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FEF7E0] text-[#B06000]">Chờ xác minh</span>;
      case 'verifying':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#E8F0FE] text-[#1A73E8]">Đang xác minh</span>;
      case 'cancelled':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#F1F3F4] text-[#5F6368]">Đã huỷ</span>;
      case 'pending_approval':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#F3E8FD] text-[#8430CE]">Đang chờ duyệt</span>;
      case 'approved':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#E6F4EA] text-[#137333]">Đã xác minh</span>;
      default:
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500">Chưa rõ</span>;
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-6">

      <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] overflow-hidden flex flex-col flex-1">
        
        {/* Top Bar: Tabs & Button inside the white box */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-b border-gray-50 gap-4">
        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar w-full sm:w-auto">
          <button className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-[#1A6447] text-white shadow-sm">
            Tất cả (1.204)
          </button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors">
            Chờ xác minh
          </button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors">
            Đã xác minh
          </button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors">
            Đã huỷ
          </button>
        </div>

        {/* Create Button */}
        <button 
          onClick={() => { setEditEntityId(null); setModalOpen(true); }}
          className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-[#175A40] text-white text-sm font-semibold rounded-xl shadow hover:bg-[#11422f] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tạo cơ sở
        </button>
      </div>

      {/* Data Table */}
      <div className="flex-1 overflow-auto p-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Cơ sở</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Khu vực</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Nhân viên</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Xác minh</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Hết hạn nhãn</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-500">Đang tải dữ liệu...</td></tr>
              ) : entities.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-500">Chưa có cơ sở nào</td></tr>
              ) : entities.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{item.entity_name} <span className="text-xs font-normal text-gray-400">({item.entity_code})</span></div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-600">{item.area?.area_name || '---'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-600">{item.staff_info?.staff_name || '---'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-600">{formatDate(item.verification_date)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-orange-600">{formatDate(item.expiration_date)}</div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleEdit(item.id.toString())} className="px-4 py-1.5 rounded-lg border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                      Sửa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
      
      {/* Create Modal */}
      {!editEntityId ? (
        <CreateEntityModal 
          isOpen={isModalOpen} 
          onClose={handleClose} 
        />
      ) : (
        <EditEntityModal 
          isOpen={isModalOpen} 
          onClose={handleClose} 
          entityId={editEntityId}
        />
      )}
    </div>
  );
}
