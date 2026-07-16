'use client';

import React, { useState, useEffect } from 'react';
import EntityForm from './EntityForm';

interface EditEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  entityId: string | null;
}

export default function EditEntityModal({ isOpen, onClose, entityId }: EditEntityModalProps) {
  const [staffList, setStaffList] = useState<any[]>([]);
  const [metadata, setMetadata] = useState<{ types: any[], areas: any[] }>({ types: [], areas: [] });
  const [initialData, setInitialData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [entityStatus, setEntityStatus] = useState<string>('');
  const [entityCode, setEntityCode] = useState<string>('');

  useEffect(() => {
    if (isOpen && entityId) {
      setIsLoaded(false);
      Promise.all([
        fetch('/api/staff').then(res => res.json()),
        fetch('/api/metadata').then(res => res.json()),
        fetch(`/api/entities/${entityId}`).then(res => res.json())
      ])
      .then(([staffData, metaData, entityData]) => {
        if (staffData.success) setStaffList(staffData.data);
        if (metaData.success) setMetadata(metaData.data);
        if (entityData.success) {
          const e = entityData.data;
          setEntityStatus(e.status);
          setEntityCode(e.entity_code);
          setInitialData({
            entity_name: e.entity_name || '',
            entity_address: e.entity_address || '',
            google_map_link: e.google_map_link || '',
            facebook_link: e.facebook_link || '',
            zalo_contact_number: e.zalo_contact_number || '',
            entity_url_suffix: e.entity_url_suffix || '',
            verification_date: e.verification_date ? new Date(e.verification_date).toLocaleDateString('en-GB') : '',
            expiration_date: e.expiration_date ? new Date(e.expiration_date).toLocaleDateString('en-GB') : '',
            agreement_doc: e.agreement_doc || '',
            other_doc: e.other_doc || '',
            verification_image: e.verification_image || '',
            entity_type_id: e.entity_type_id?.toString() || '',
            area_id: e.area_id?.toString() || '',
            staff_info_id: e.staff_info_id?.toString() || '',
            auth_full_name: e.authorised_person?.full_name || '',
            auth_id_number: e.authorised_person?.id_number || '',
            auth_phone_number: e.authorised_person?.phone_number || '',
            auth_email: e.authorised_person?.email || '',
            critical_email: e.critical_info?.email || '',
            critical_phone: e.critical_info?.phone_number || '',
            business_name: e.verification_info?.business_name || '',
            business_reg_number: e.verification_info?.business_reg_number || '',
            busines_reg_doc_url: e.verification_info?.busines_reg_doc || '',
            business_other_docs_url: e.verification_info?.other_docs || '',
            auth_agreement_doc_url: e.authorised_person?.auth_agreement_doc || '',
            auth_id_image_url: e.authorised_person?.id_image || '',
            auth_person_image_url: e.authorised_person?.authorised_person_image || ''
          });
        }
        setIsLoaded(true);
      })
      .catch(err => {
        console.error(err);
        setIsLoaded(true);
      });
    }
  }, [isOpen, entityId]);

  const handleSubmit = async (payload: any, status: string) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/entities/${entityId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        alert("Cập nhật cơ sở thành công!");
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

  if (!isLoaded || !initialData) {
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
      initialData={initialData}
      metadata={metadata} 
      staffList={staffList} 
      isSubmittingParent={isSubmitting}
      onSubmit={handleSubmit}
      onCancel={onClose}
      entityCode={entityCode}
      entityStatus={entityStatus}
    />
  );
}
