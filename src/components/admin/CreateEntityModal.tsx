'use client';

import React, { useState, useEffect } from 'react';
import EntityForm from './EntityForm';

interface CreateEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateEntityModal({ isOpen, onClose }: CreateEntityModalProps) {
  const [staffList, setStaffList] = useState<any[]>([]);
  const [metadata, setMetadata] = useState<{ types: any[], areas: any[], banks?: any[] }>({ types: [], areas: [], banks: [] });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsLoaded(false);
      Promise.all([
        fetch('/api/staff').then(res => res.json()),
        fetch('/api/metadata').then(res => res.json())
      ])
      .then(([staffData, metaData]) => {
        if (staffData.success) setStaffList(staffData.data);
        if (metaData.success) setMetadata(metaData.data);
        setIsLoaded(true);
      })
      .catch(err => {
        console.error(err);
        setIsLoaded(true);
      });
    }
  }, [isOpen]);

  const handleSubmit = async (payload: any, status: string) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/entities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        alert("Tạo cơ sở thành công! Mã cơ sở: " + data.data.entity_code);
        onClose();
        window.location.reload();
      } else {
        alert("Lỗi: " + data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi kết nối đến máy chủ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 sm:p-6">
        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm font-bold text-gray-700">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <EntityForm 
      metadata={metadata} 
      staffList={staffList} 
      isSubmittingParent={isSubmitting}
      onSubmit={handleSubmit}
      onCancel={onClose}
      entityCode=""
      entityStatus=""
    />
  );
}
