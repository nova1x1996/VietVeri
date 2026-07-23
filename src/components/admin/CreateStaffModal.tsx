'use client';

import React, { useState, useEffect } from 'react';
import { X, User, UploadCloud } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CreateStaffModal({ isOpen }: { isOpen: boolean }) {
  const router = useRouter();

  // Các state lưu trữ dữ liệu form
  const [formData, setFormData] = useState({
    staff_name: '',
    staff_gender: 'Nam',
    staff_phone_number: '',
    staff_email: '',
    staff_birthday: '',
    staff_id_number: '',
    staff_pw: '',
    staff_area: '',
    staff_id_photo: '',
    staff_avatar_photo: '',
    staff_signed_document: '',
  });

  const [areaList, setAreaList] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/metadata')
        .then(res => res.json())
        .then(data => {
          if (data.success && data.data.areas) {
            setAreaList(data.data.areas);
          }
        })
        .catch(console.error);
    }
  }, [isOpen]);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleClose = () => {
    // Reset form khi đóng
    setFormData({
      staff_name: '', staff_gender: 'Nam', staff_phone_number: '',
      staff_email: '', staff_birthday: '', staff_id_number: '', staff_pw: '', staff_area: '',
      staff_id_photo: '', staff_avatar_photo: '', staff_signed_document: '',
    });
    setErrors({});
    router.push('/admin/staff'); // Bỏ query param để đóng
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fData = new FormData();
    fData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: fData,
      });
      const data = await res.json();
      if (data.success) {
        setFormData(prev => ({ ...prev, [fieldName]: data.url }));
      } else {
        alert('Upload thất bại: ' + data.message);
      }
    } catch (err) {
      alert('Lỗi upload file');
    }
  };

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    if (!formData.staff_name.trim()) newErrors.staff_name = 'Vui lòng nhập họ và tên';
    if (!formData.staff_pw) newErrors.staff_pw = 'Vui lòng nhập mật khẩu';
    if (!formData.staff_email.trim()) {
      newErrors.staff_email = 'Vui lòng nhập email';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.staff_email)) {
      newErrors.staff_email = 'Email không đúng định dạng';
    }
    if (formData.staff_phone_number && !/^\d+$/.test(formData.staff_phone_number)) {
      newErrors.staff_phone_number = 'Số điện thoại chỉ được chứa chữ số';
    }
    if (!formData.staff_area) newErrors.staff_area = 'Vui lòng chọn khu vực quản lý';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const res = await fetch('/api/staff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        // Tắt modal và reload
        handleClose();
        router.refresh(); 
      } else {
        alert(data.message || 'Có lỗi xảy ra');
      }
    } catch (err) {
      alert('Lỗi kết nối server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl flex flex-col my-auto border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Tạo nhân viên</h2>
          <button 
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col gap-6">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-gray-700" />
            <h3 className="text-[15px] font-bold text-gray-900">Thông tin nhân viên</h3>
          </div>



          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Row 1 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-900">Tên *</label>
              <input name="staff_name" value={formData.staff_name} onChange={handleChange} type="text" placeholder="Nguyễn Văn A" className={`w-full px-4 py-2.5 rounded-lg border ${errors.staff_name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#175A40]'} focus:outline-none focus:ring-2 text-sm`} />
              {errors.staff_name && <span className="text-red-500 text-xs font-medium">{errors.staff_name}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">Giới tính *</label>
              <select name="staff_gender" value={formData.staff_gender} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#175A40] text-sm text-gray-700 bg-white">
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-900">Số điện thoại</label>
              <input name="staff_phone_number" value={formData.staff_phone_number} onChange={handleChange} type="text" placeholder="0901234567" className={`w-full px-4 py-2.5 rounded-lg border ${errors.staff_phone_number ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#175A40]'} focus:outline-none focus:ring-2 text-sm`} />
              {errors.staff_phone_number && <span className="text-red-500 text-xs font-medium">{errors.staff_phone_number}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-900">Email *</label>
              <input name="staff_email" value={formData.staff_email} onChange={handleChange} type="email" placeholder="example@gmail.com" className={`w-full px-4 py-2.5 rounded-lg border ${errors.staff_email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#175A40]'} focus:outline-none focus:ring-2 text-sm`} />
              {errors.staff_email && <span className="text-red-500 text-xs font-medium">{errors.staff_email}</span>}
            </div>

            {/* Row 3 */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">Ngày sinh</label>
              <input name="staff_birthday" value={formData.staff_birthday} onChange={handleChange} type="date" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#175A40] text-sm" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">Số CCCD</label>
              <input name="staff_id_number" value={formData.staff_id_number} onChange={handleChange} type="text" placeholder="079012345678" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#175A40] text-sm" />
            </div>
          </div>

          {/* Row 4 (Mật khẩu & Khu vực) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-900">Mật khẩu *</label>
              <input name="staff_pw" value={formData.staff_pw} onChange={handleChange} type="password" placeholder="Đặt mật khẩu đăng nhập" className={`w-full px-4 py-2.5 rounded-lg border ${errors.staff_pw ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#175A40]'} focus:outline-none focus:ring-2 text-sm`} />
              {errors.staff_pw && <span className="text-red-500 text-xs font-medium">{errors.staff_pw}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-900">Khu vực quản lý *</label>
              <select name="staff_area" value={formData.staff_area} onChange={handleChange} className={`w-full px-4 py-2.5 rounded-lg border ${errors.staff_area ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#175A40]'} focus:outline-none focus:ring-2 text-sm text-gray-700 bg-white`}>
                <option value="">-- Chọn khu vực --</option>
                {areaList.map(area => (
                  <option key={area.id} value={area.id.toString()}>{area.area_name}</option>
                ))}
              </select>
              {errors.staff_area && <span className="text-red-500 text-xs font-medium">{errors.staff_area}</span>}
            </div>
          </div>

          {/* Upload Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">Hình ảnh CCCD</label>
              <label className={`flex flex-col items-center justify-center border-2 border-dashed border-[#175A40]/30 rounded-xl ${formData.staff_id_photo ? 'p-1' : 'py-8'} bg-[#175A40]/5 hover:bg-[#175A40]/10 cursor-pointer transition-colors relative overflow-hidden group`}>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'staff_id_photo')} />
                {formData.staff_id_photo ? (
                   <div className="w-full h-32 relative rounded-lg overflow-hidden">
                     <img src={formData.staff_id_photo} alt="CCCD Preview" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="text-white text-xs font-medium">Đổi ảnh khác</span>
                     </div>
                   </div>
                ) : (
                  <>
                    <UploadCloud className="w-6 h-6 text-[#175A40] mb-2" />
                    <span className="text-xs text-[#175A40] font-medium">Bấm để tải lên CCCD</span>
                  </>
                )}
              </label>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">Hình ảnh đại diện</label>
              <label className={`flex flex-col items-center justify-center border-2 border-dashed border-[#175A40]/30 rounded-xl ${formData.staff_avatar_photo ? 'p-1' : 'py-8'} bg-[#175A40]/5 hover:bg-[#175A40]/10 cursor-pointer transition-colors relative overflow-hidden group`}>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'staff_avatar_photo')} />
                {formData.staff_avatar_photo ? (
                   <div className="w-full h-32 relative rounded-lg overflow-hidden">
                     <img src={formData.staff_avatar_photo} alt="Avatar Preview" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="text-white text-xs font-medium">Đổi ảnh khác</span>
                     </div>
                   </div>
                ) : (
                  <>
                    <UploadCloud className="w-6 h-6 text-[#175A40] mb-2" />
                    <span className="text-xs text-[#175A40] font-medium">Bấm để tải lên Ảnh đại diện</span>
                  </>
                )}
              </label>
            </div>
          </div>

          {/* Upload Full Width */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-sm font-semibold text-gray-900">Biên bản thỏa thuận</label>
            <label className={`flex flex-col items-center justify-center border-2 border-dashed border-[#175A40]/30 rounded-xl ${formData.staff_signed_document ? 'p-1' : 'py-8'} bg-[#175A40]/5 hover:bg-[#175A40]/10 cursor-pointer transition-colors relative overflow-hidden group`}>
              <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => handleFileUpload(e, 'staff_signed_document')} />
              {formData.staff_signed_document ? (
                 <div className="w-full h-32 relative rounded-lg overflow-hidden bg-white flex items-center justify-center">
                   {formData.staff_signed_document.endsWith('.pdf') ? (
                     <span className="text-[#175A40] font-bold">Đã tải lên Biên bản (PDF)</span>
                   ) : (
                     <img src={formData.staff_signed_document} alt="Document Preview" className="w-full h-full object-cover" />
                   )}
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <span className="text-white text-xs font-medium">Tải lại file khác</span>
                   </div>
                 </div>
              ) : (
                <>
                  <UploadCloud className="w-6 h-6 text-[#175A40] mb-2" />
                  <span className="text-xs text-[#175A40] font-medium">Bấm để tải lên Biên bản</span>
                </>
              )}
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/50 rounded-b-2xl">
          <button 
            onClick={handleClose}
            className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors text-sm bg-white shadow-sm"
          >
            Thoát
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-[#175A40] text-white font-semibold hover:bg-[#11422f] transition-colors text-sm shadow-sm disabled:opacity-50"
          >
            {loading ? 'Đang tạo...' : 'Tạo nhân viên'}
          </button>
        </div>

      </div>
    </div>
  );
}
