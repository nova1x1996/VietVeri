'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Home,
  Briefcase,
  User,
  Mail,
  Landmark,
  UserCheck,
  CloudUpload,
  Calendar,
  Image as ImageIcon,
  Plus
} from 'lucide-react';

interface EntityFormProps {
  initialData?: any;
  metadata: { types: any[], areas: any[], banks?: any[] };
  staffList: any[];
  isSubmittingParent: boolean;
  onSubmit: (payload: any, status: string) => void;
  onCancel: () => void;
  entityCode: string;
  entityStatus: string;
}

export default function EntityForm({ initialData, metadata, staffList, isSubmittingParent, onSubmit, onCancel, entityCode, entityStatus }: EntityFormProps) {
  const isEditMode = !!initialData;
  
        const [selectedStaffId, setSelectedStaffId] = useState<string>(initialData?.staff_info_id?.toString() || (staffList.length > 0 ? staffList[0].id.toString() : ''));
    
  const [fileData, setFileData] = useState<{
    verification_images: File[];
    agreement_doc: File | null;
    other_doc: File | null;
    auth_id_image: File | null;
    auth_person_image: File | null;
    auth_agreement_doc: File | null;
    busines_reg_doc: File | null;
    business_other_docs: File | null;
  }>({ verification_images: [], agreement_doc: null, other_doc: null, auth_id_image: null, auth_person_image: null, auth_agreement_doc: null, busines_reg_doc: null, business_other_docs: null });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    if (e.target.files && e.target.files.length > 0) {
      if (field === 'verification_images') {
        const newFiles = Array.from(e.target.files);
        setFileData(prev => ({
          ...prev,
          verification_images: [...prev.verification_images, ...newFiles]
        }));
      } else {
        setFileData(prev => ({ ...prev, [field]: e.target.files![0] }));
      }
    }
  };

  const removeVerificationImage = (index: number) => {
    setFileData(prev => {
      const newImages = [...prev.verification_images];
      newImages.splice(index, 1);
      return { ...prev, verification_images: newImages };
    });
  };

  const getDownloadUrl = (url: string | undefined | null) => {
    if (!url) return '';
    return url;
  };

  const uploadToCloudinary = async (file: File) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !uploadPreset) return null;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    try {
      let resourceType = 'auto';
      if (file.name.match(/\.(pdf|doc|docx|xls|xlsx|zip|rar|txt)$/i)) {
        resourceType = 'raw';
      }
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, { method: 'POST', body: formData });
      const data = await res.json();
      return data.secure_url;
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  // Form State
  const [formData, setFormData] = useState({
    entity_name: '',
    entity_address: '',
    google_map_link: '',
    facebook_link: '',
    zalo_contact_number: '',
    entity_url_suffix: '',
    verification_date: '',
    expiration_date: '',
    agreement_doc: '',
    other_doc: '',
    verification_image: '',
    entity_type_id: '',
    area_id: '',
    auth_full_name: '',
    auth_id_number: '',
    auth_phone_number: '',
    auth_email: '',
    critical_email: '',
    critical_phone: '',
    business_name: '',
    business_reg_number: '',
    busines_reg_doc_url: '',
    business_other_docs_url: '',
    auth_agreement_doc_url: '',
    auth_id_image_url: '',
    auth_person_image_url: '',
    bank_list_id: '',
    bank_account_number: '',
    bank_account_holder_name: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      if (initialData.staff_info_id) setSelectedStaffId(initialData.staff_info_id.toString());
    } else {
      setFormData(prev => ({
        ...prev,
        entity_type_id: metadata.types?.length > 0 ? metadata.types[0].id.toString() : '',
        area_id: metadata.areas?.length > 0 ? metadata.areas[0].id.toString() : '',
      }));
    }
  }, [initialData, metadata]);

  const selectedStaff = staffList.find(s => s.id.toString() === selectedStaffId);


  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (submitStatus: string) => {
    const newErrors: Record<string, string> = {};
    if (!formData.entity_name?.trim()) newErrors.entity_name = 'Bắt buộc nhập tên cơ sở';
    if (!formData.entity_address?.trim()) newErrors.entity_address = 'Bắt buộc nhập địa chỉ';
    if (!formData.entity_type_id) newErrors.entity_type_id = 'Bắt buộc chọn phân loại';
    if (!formData.area_id) newErrors.area_id = 'Bắt buộc chọn khu vực';
    if (formData.auth_email && !/^\S+@\S+\.\S+$/.test(formData.auth_email)) newErrors.auth_email = 'Email không hợp lệ';
    if (formData.critical_email && !/^\S+@\S+\.\S+$/.test(formData.critical_email)) newErrors.critical_email = 'Email không hợp lệ';
    if (formData.zalo_contact_number && !/^\d+$/.test(formData.zalo_contact_number)) newErrors.zalo_contact_number = 'Số điện thoại chỉ được chứa số';
    if (formData.bank_account_number && !/^\d+$/.test(formData.bank_account_number)) newErrors.bank_account_number = 'Số tài khoản chỉ được chứa số';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Vui lòng kiểm tra lại các trường bị báo lỗi đỏ!');
      return;
    }
    setErrors({});

    try {
      let verifUrl = formData.verification_image;
      let agreeUrl = formData.agreement_doc;
      let otherUrl = formData.other_doc;

      if (fileData.verification_images.length > 0) {
        const uploadedUrls = await Promise.all(fileData.verification_images.map(f => uploadToCloudinary(f)));
        const validUrls = uploadedUrls.filter(url => url !== null);
        
        let existingUrls: string[] = [];
        if (formData.verification_image) {
          try {
            existingUrls = JSON.parse(formData.verification_image);
          } catch (e) {
            existingUrls = [formData.verification_image];
          }
        }
        verifUrl = JSON.stringify([...existingUrls, ...validUrls]);
      }

      const [
        agreeUrlUpload,
        otherUrlUpload,
        authIdImageUrlUpload,
        authPersonImageUrlUpload,
        authAgreementDocUrlUpload,
        businesRegDocUrlUpload,
        businessOtherDocsUrlUpload
      ] = await Promise.all([
        fileData.agreement_doc ? uploadToCloudinary(fileData.agreement_doc) : Promise.resolve(null),
        fileData.other_doc ? uploadToCloudinary(fileData.other_doc) : Promise.resolve(null),
        fileData.auth_id_image ? uploadToCloudinary(fileData.auth_id_image) : Promise.resolve(null),
        fileData.auth_person_image ? uploadToCloudinary(fileData.auth_person_image) : Promise.resolve(null),
        fileData.auth_agreement_doc ? uploadToCloudinary(fileData.auth_agreement_doc) : Promise.resolve(null),
        fileData.busines_reg_doc ? uploadToCloudinary(fileData.busines_reg_doc) : Promise.resolve(null),
        fileData.business_other_docs ? uploadToCloudinary(fileData.business_other_docs) : Promise.resolve(null)
      ]);

      if (agreeUrlUpload) agreeUrl = agreeUrlUpload;
      if (otherUrlUpload) otherUrl = otherUrlUpload;

      let authIdImageUrl = authIdImageUrlUpload;
      let authPersonImageUrl = authPersonImageUrlUpload;
      let authAgreementDocUrl = authAgreementDocUrlUpload;
      let businesRegDocUrl = businesRegDocUrlUpload;
      let businessOtherDocsUrl = businessOtherDocsUrlUpload;

      const payload = {
        ...formData,
        verification_image: verifUrl,
        agreement_doc: agreeUrl,
        other_doc: otherUrl,
        staff_info_id: selectedStaffId,
        status: submitStatus,
        auth_id_image_url: authIdImageUrl,
        auth_person_image_url: authPersonImageUrl,
        auth_agreement_doc_url: authAgreementDocUrl,
        critical_email: formData.critical_email,
        critical_phone: formData.critical_phone,
        busines_reg_doc_url: businesRegDocUrl,
        business_other_docs_url: businessOtherDocsUrl
      };

      onSubmit(payload, submitStatus);
    } catch (error) {
      console.error(error);
      alert("Lỗi quá trình tải file ảnh/document. Vui lòng thử lại.");
    }
  };

  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh] sm:h-auto sm:max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="px-8 py-5 border-b border-gray-100 shrink-0 bg-white">
          {!initialData ? (
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-gray-900">Tạo cơ sở</h2>
              <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <button onClick={onCancel} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1 w-max">
                &larr; Quay lại danh sách cơ sở
              </button>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-extrabold text-gray-900">{formData.entity_name || 'Chi tiết cơ sở'}</h2>
                  <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-[#E6F4EA] text-[#137333] border border-[#137333]/20">
                    {entityStatus === 'approved' ? 'Đã xác minh' : entityStatus === 'pending_verification' ? 'Chờ xác minh' : entityStatus === 'verifying' ? 'Đang xác minh' : entityStatus === 'cancelled' ? 'Đã huỷ' : 'Trạng thái'}
                  </span>
                  <span className="text-xs font-medium text-gray-500">Mã: {entityCode}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 bg-gray-50/30 custom-scrollbar">
          <div className="flex flex-col gap-6">

            {/* Khối 1: Thông tin cơ sở */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Home className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Thông tin cơ sở</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Tên cơ sở <span className="text-red-500">*</span>
                  </label>
                  <input name="entity_name" value={formData.entity_name} onChange={handleChange} type="text" className={`w-full px-3 py-2 border ${errors.entity_name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-lg text-sm focus:ring-1 focus:outline-none`} />
                  {errors.entity_name && <span className="text-red-500 text-[11px] font-medium">{errors.entity_name}</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Mã cơ sở</label>
                  <input type="text" placeholder="Tự động tạo (6 số)" disabled className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Địa chỉ *</label>
                  <input name="entity_address" value={formData.entity_address} onChange={handleChange} type="text" className={`w-full px-3 py-2 border ${errors.entity_address ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-lg text-sm focus:ring-1 focus:outline-none`} />
                  {errors.entity_address && <span className="text-red-500 text-[11px] font-medium">{errors.entity_address}</span>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Link Google Map</label>
                  <input name="google_map_link" value={formData.google_map_link} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Link Facebook</label>
                  <input name="facebook_link" value={formData.facebook_link} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số điện thoại/Zalo</label>
                  <input name="zalo_contact_number" value={formData.zalo_contact_number} onChange={handleChange} type="text" className={`w-full px-3 py-2 border ${errors.zalo_contact_number ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-lg text-sm focus:ring-1 focus:outline-none`} />
                  {errors.zalo_contact_number && <span className="text-red-500 text-[11px] font-medium">{errors.zalo_contact_number}</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">URL Suffix</label>
                  <input name="entity_url_suffix" value={formData.entity_url_suffix} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phân loại *</label>
                  <select name="entity_type_id" value={formData.entity_type_id} onChange={handleChange} className={`w-full px-3 py-2 border ${errors.entity_type_id ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-lg text-sm bg-white focus:ring-1 focus:outline-none`}>
                    {metadata.types.map((type: any) => (
                      <option key={type.id} value={type.id}>{type.type_name}</option>
                    ))}
                  </select>
                  {errors.entity_type_id && <span className="text-red-500 text-[11px] font-medium">{errors.entity_type_id}</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Khu vực *</label>
                  <select name="area_id" value={formData.area_id} onChange={handleChange} className={`w-full px-3 py-2 border ${errors.area_id ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-primary'} rounded-lg text-sm bg-white focus:ring-1 focus:outline-none`}>
                    {metadata.areas.map((area: any) => (
                      <option key={area.id} value={area.id}>{area.area_name}</option>
                    ))}
                  </select>
                  {errors.area_id && <span className="text-red-500 text-[11px] font-medium">{errors.area_id}</span>}
                </div>

                <div className="relative">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Ngày xác minh</label>
                  <div className="relative">
                    <input name="verification_date" value={formData.verification_date} onChange={handleChange} type="date" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Ngày hết hạn</label>
                  <div className="relative">
                    <input name="expiration_date" value={formData.expiration_date} onChange={handleChange} type="date" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                  </div>
                </div>

                <div className="md:col-span-2 mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Hình ảnh xác minh cơ sở</label>
                  <div className="flex flex-wrap gap-3">
                    {/* Danh sách ảnh đã chọn (File object) */}
                    {fileData.verification_images.map((file, idx) => (
                      <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                        <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removeVerificationImage(idx)} className="absolute top-1 right-1 w-4 h-4 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors">
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                    {/* Dữ liệu ảnh cũ (Cho Form Edit) */}
                    {formData.verification_image && fileData.verification_images.length === 0 && (
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                        <img src={formData.verification_image.startsWith('[') ? JSON.parse(formData.verification_image)[0] : formData.verification_image} alt="Verification" className="w-full h-full object-cover" />
                      </div>
                    )}
                    {/* Nút Upload nhiều */}
                    <input type="file" multiple id="upload_verif" onChange={(e) => handleFileChange(e, 'verification_images')} className="hidden" accept="image/*" />
                    <label htmlFor="upload_verif" className="w-16 h-16 rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer shrink-0">
                      <Plus className="w-4 h-4" />
                      <span className="text-[10px] font-medium mt-0.5">Thêm ảnh</span>
                    </label>
                  </div>
                </div>

                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Biên bản thoả thuận</label>
                  <div className="flex flex-col gap-2">
                    <input type="file" id="upload_agree" accept="image/*,.pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'agreement_doc')} className="hidden" />
                    <label htmlFor="upload_agree" className="w-full h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors p-2 text-center">
                      <CloudUpload className="w-5 h-5 mb-2 text-gray-400 shrink-0" />
                      {fileData.agreement_doc ? 'Đã chọn tệp mới ✓ (Bấm đổi)' : (formData.agreement_doc ? 'Đã có tệp trên hệ thống ✓ (Bấm đổi)' : 'Tải lên Ảnh / PDF / Word')}
                    </label>
                    {fileData.agreement_doc ? (
                      <span className="text-xs text-green-600 truncate text-center">{fileData.agreement_doc.name}</span>
                    ) : (
                      formData.agreement_doc && <a href={getDownloadUrl(formData.agreement_doc)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate text-center">Tải tệp hiện tại</a>
                    )}
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giấy tờ khác</label>
                  <div className="flex flex-col gap-2">
                    <input type="file" id="upload_other" accept="image/*,.pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'other_doc')} className="hidden" />
                    <label htmlFor="upload_other" className="w-full h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors p-2 text-center">
                      <CloudUpload className="w-5 h-5 mb-2 text-gray-400 shrink-0" />
                      {fileData.other_doc ? 'Đã chọn tệp mới ✓ (Bấm đổi)' : (formData.other_doc ? 'Đã có tệp trên hệ thống ✓ (Bấm đổi)' : 'Tải lên Ảnh / PDF / Word')}
                    </label>
                    {fileData.other_doc ? (
                      <span className="text-xs text-green-600 truncate text-center">{fileData.other_doc.name}</span>
                    ) : (
                      formData.other_doc && <a href={getDownloadUrl(formData.other_doc)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate text-center">Tải tệp hiện tại</a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Khối 2: Thông tin kinh doanh */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Briefcase className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Thông tin kinh doanh</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Tên kinh doanh</label>
                  <input name="business_name" value={formData.business_name} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Mã số kinh doanh</label>
                  <input name="business_reg_number" value={formData.business_reg_number} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>

                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giấy ĐKKD</label>
                  <div className="flex flex-col gap-2">
                    <input type="file" id="upload_bus_reg" accept="image/*,.pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'busines_reg_doc')} className="hidden" />
                    <label htmlFor="upload_bus_reg" className="w-full h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors p-2 text-center">
                      <CloudUpload className="w-5 h-5 mb-2 text-gray-400 shrink-0" />
                      {fileData.busines_reg_doc ? 'Đã chọn tệp mới ✓ (Bấm đổi)' : (formData.busines_reg_doc_url ? 'Đã có tệp trên hệ thống ✓ (Bấm đổi)' : 'Tải lên Ảnh / PDF / Word')}
                    </label>
                    {fileData.busines_reg_doc ? (
                      <span className="text-xs text-green-600 truncate text-center">{fileData.busines_reg_doc.name}</span>
                    ) : (
                      formData.busines_reg_doc_url && <a href={getDownloadUrl(formData.busines_reg_doc_url)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate text-center">Tải tệp hiện tại</a>
                    )}
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giấy tờ khác</label>
                  <div className="flex flex-col gap-2">
                    <input type="file" id="upload_bus_other" accept="image/*,.pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'business_other_docs')} className="hidden" />
                    <label htmlFor="upload_bus_other" className="w-full h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors p-2 text-center">
                      <CloudUpload className="w-5 h-5 mb-2 text-gray-400 shrink-0" />
                      {fileData.business_other_docs ? 'Đã chọn tệp mới ✓ (Bấm đổi)' : (formData.business_other_docs_url ? 'Đã có tệp trên hệ thống ✓ (Bấm đổi)' : 'Tải lên Ảnh / PDF / Word')}
                    </label>
                    {fileData.business_other_docs ? (
                      <span className="text-xs text-green-600 truncate text-center">{fileData.business_other_docs.name}</span>
                    ) : (
                      formData.business_other_docs_url && <a href={getDownloadUrl(formData.business_other_docs_url)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate text-center">Tải tệp hiện tại</a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Khối 3: Người đại diện / Uỷ quyền */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <User className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Thông tin người đại diện / ủy quyền</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Họ và tên</label>
                  <input name="auth_full_name" value={formData.auth_full_name} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số CCCD</label>
                  <input name="auth_id_number" value={formData.auth_id_number} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số điện thoại</label>
                  <input name="auth_phone_number" value={formData.auth_phone_number} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                  <input name="auth_email" value={formData.auth_email} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>

                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Hình chụp CCCD</label>
                  <div className="flex gap-3">
                    <input type="file" id="upload_cccd" onChange={(e) => handleFileChange(e, 'auth_id_image')} className="hidden" accept="image/*" />
                    <label htmlFor="upload_cccd" className="w-16 h-16 rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors cursor-pointer shrink-0">
                      <Plus className="w-4 h-4" />
                      <span className="text-[10px] font-medium mt-0.5">Thêm ảnh</span>
                    </label>
                    {fileData.auth_id_image ? (
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                        <img src={URL.createObjectURL(fileData.auth_id_image)} alt="CCCD" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      formData.auth_id_image_url && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                          <img src={formData.auth_id_image_url} alt="CCCD" className="w-full h-full object-cover" />
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Hình chụp người đại diện</label>
                  <div className="flex gap-3">
                    <input type="file" id="upload_daidien" onChange={(e) => handleFileChange(e, 'auth_person_image')} className="hidden" accept="image/*" />
                    <label htmlFor="upload_daidien" className="w-16 h-16 rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors cursor-pointer shrink-0">
                      <Plus className="w-4 h-4" />
                      <span className="text-[10px] font-medium mt-0.5">Thêm ảnh</span>
                    </label>
                    {fileData.auth_person_image ? (
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                        <img src={URL.createObjectURL(fileData.auth_person_image)} alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      formData.auth_person_image_url && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                          <img src={formData.auth_person_image_url} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="md:col-span-2 mt-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Biên bản uỷ quyền</label>
                  <div className="flex flex-col gap-2">
                    <input type="file" id="upload_auth_agree" accept="image/*,.pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'auth_agreement_doc')} className="hidden" />
                    <label htmlFor="upload_auth_agree" className="w-full h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors p-2 text-center">
                      <CloudUpload className="w-5 h-5 mb-2 text-gray-400 shrink-0" />
                      {fileData.auth_agreement_doc ? 'Đã chọn tệp mới ✓ (Bấm đổi)' : (formData.auth_agreement_doc_url ? 'Đã có tệp trên hệ thống ✓ (Bấm đổi)' : 'Tải lên Ảnh / PDF / Word')}
                    </label>
                    {fileData.auth_agreement_doc ? (
                      <span className="text-xs text-green-600 truncate text-center">{fileData.auth_agreement_doc.name}</span>
                    ) : (
                      formData.auth_agreement_doc_url && <a href={getDownloadUrl(formData.auth_agreement_doc_url)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate text-center">Tải tệp hiện tại</a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Khối 4: Yêu cầu thay đổi */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Mail className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Yêu cầu thay đổi thông tin qua</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                  <input name="critical_email" value={formData.critical_email} onChange={handleChange} type="text" placeholder="Email liên hệ để yêu cầu thay đổi" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số điện thoại</label>
                  <input name="critical_phone" value={formData.critical_phone} onChange={handleChange} type="text" placeholder="Số điện thoại liên hệ yêu cầu thay đổi" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
              </div>
            </div>

            {/* Khối 5: Ngân hàng */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Landmark className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Tài khoản ngân hàng</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Ngân hàng</label>
                  <select name="bank_list_id" value={formData.bank_list_id} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:ring-1 focus:ring-primary focus:outline-none">
                    <option value="">-- Chọn ngân hàng --</option>
                    {metadata.banks?.map((b: any) => (
                      <option key={b.id} value={b.id}>{b.bank_short_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số tài khoản</label>
                  <input name="bank_account_number" value={formData.bank_account_number} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Chủ tài khoản</label>
                  <input name="bank_account_holder_name" value={formData.bank_account_holder_name} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none" />
                </div>
              </div>
            </div>

            {/* Khối 6: Nhân viên */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <UserCheck className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Nhân viên xác thực</h3>
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Chọn nhân viên</label>
                  <select
                    value={selectedStaffId}
                    onChange={(e) => setSelectedStaffId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none bg-white"
                  >
                    {staffList.length === 0 && <option value="">Đang tải...</option>}
                    {staffList.map((staff) => (
                      <option key={staff.id} value={staff.id}>
                        {staff.staff_name} ({staff.staff_code})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Info Display */}
                {selectedStaff && (
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mt-2">
                    <div className="grid grid-cols-[120px_1fr] gap-y-3 text-sm">
                      <div className="text-gray-500 font-medium">Tên</div>
                      <div className="font-bold text-gray-900">{selectedStaff.staff_name}</div>

                      <div className="text-gray-500 font-medium">Mã nhân viên</div>
                      <div className="font-bold text-gray-900">{selectedStaff.staff_code}</div>

                      <div className="text-gray-500 font-medium">Email</div>
                      <div className="font-bold text-gray-900">{selectedStaff.staff_email}</div>

                      <div className="text-gray-500 font-medium">Số điện thoại</div>
                      <div className="font-bold text-gray-900">{selectedStaff.staff_phone_number || 'Chưa cập nhật'}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 px-8 py-5 border-t border-gray-100 bg-white shrink-0">
          <button
            onClick={onCancel}
            disabled={isSubmittingParent}
            className="px-6 py-2.5 rounded-full border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Thoát
          </button>
          {!initialData ? (
            <>
              <button
                onClick={() => handleSubmit('pending_verification')}
                disabled={isSubmittingParent}
                className="px-6 py-2.5 rounded-full bg-[#379462] text-white text-sm font-bold hover:bg-[#2b784f] transition-colors shadow-sm disabled:opacity-50"
              >
                {isSubmittingParent ? 'Đang lưu...' : 'Tạo cơ sở'}
              </button>
              <button
                onClick={() => handleSubmit('verifying')}
                disabled={isSubmittingParent}
                className="px-6 py-2.5 rounded-full bg-[#1A6447] text-white text-sm font-bold hover:bg-[#15533a] transition-colors shadow-sm disabled:opacity-50"
              >
                Xác minh ngay
              </button>
            </>
          ) : (
            <button
              onClick={() => handleSubmit(entityStatus)}
              disabled={isSubmittingParent}
              className="px-6 py-2.5 rounded-full bg-[#1A6447] text-white text-sm font-bold hover:bg-[#15533a] transition-colors shadow-sm disabled:opacity-50"
            >
              {isSubmittingParent ? 'Đang cập nhật...' : 'Lưu thay đổi'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
