'use client';

import { ArrowLeft, MapPin, Map, PhoneCall, Link2, Flag, FileText, CheckCircle2, ShieldCheck, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

type DetailData = {
  name: string; address: string; location: string; mapLink: string | null; facebookLink: string | null; phoneContact: string | null; verificationDate: string; images: any;
  bankAccount: string | undefined; bankHolder: string | null | undefined; bankName: string | null | undefined; bankShort: string | null | undefined;
  hasBusinessReg: boolean; hasEnterpriseReg: boolean; hasIdCard: boolean; hasAgreement: boolean;
};

export default function VerifiedDetail({ data }: { data: DetailData }) {
  // Format Số tài khoản có khoảng cách (VD: 1023 4567 890)
  const formatBank = (acc: string | undefined) => {
    if (!acc) return 'ĐANG CẬP NHẬT';
    return acc.replace(/(\d{4})/g, '$1 ').trim();
  };

  const imagesToShow = [...data.images];
  while (imagesToShow.length < 3) {
    imagesToShow.push(''); // Fill rỗng nếu chưa đủ 3 ảnh
  }

  return (
    <div className="w-full flex flex-col items-start bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
      
      {/* Nút Quay Lại */}
      <Link href="/verified" className="flex items-center gap-2 text-gray-500 hover:text-[#175A40] transition-colors mb-6 text-sm font-semibold">
        <ArrowLeft className="w-4 h-4" />
        Quay lại danh sách
      </Link>

      {/* Header (Tên & Địa chỉ) */}
      <h1 className="text-3xl md:text-[40px] font-extrabold text-[#175A40] leading-tight mb-3">
        {data.name}
      </h1>
      
      <div className="flex flex-wrap items-center gap-2 text-gray-600 mb-10 text-[15px]">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span>{data.address || 'Đang cập nhật địa chỉ'}</span>
        {data.mapLink && (
          <a href={data.mapLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[#175A40] font-bold hover:underline ml-2">
            <Map className="w-4 h-4" />
            Xem trên bản đồ
          </a>
        )}
      </div>

      {/* Main Layout 2 Cột */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 w-full">
        
        {/* CỘT TRÁI (Hồ sơ thực địa) */}
        <div className="lg:col-span-2 flex flex-col gap-6 order-2 lg:order-1">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#175A40]" />
              Hồ sơ kiểm tra thực địa
            </h3>
            <span className="text-sm text-gray-500 font-medium">
              Xác minh: {data.verificationDate}
            </span>
          </div>

          {/* Lưới 3 Ảnh Thực Địa */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {imagesToShow.slice(0, 3).map((imgUrl, idx) => (
              <div key={idx} className="w-full aspect-square bg-[#F9F8F6] rounded-2xl relative overflow-hidden border border-gray-100 flex flex-col items-center justify-center">
                {imgUrl ? (
                  <img src={imgUrl} alt="Thực địa" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-10 h-10 text-gray-200" />
                )}
                {/* OkPay Badge Placeholder */}
                <div className="absolute bottom-3 left-3 bg-[#175A40] text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm">
                  OkPay
                </div>
              </div>
            ))}
          </div>

          {/* Lưới 4 Giấy Tờ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <PaperCard title="Giấy phép kinh doanh" hasPaper={data.hasBusinessReg} />
            <PaperCard title="Giấy ĐK doanh nghiệp" hasPaper={data.hasEnterpriseReg} />
            <PaperCard title="CCCD người đại diện" hasPaper={data.hasIdCard} isId />
            <PaperCard title="Biên bản xác nhận" hasPaper={data.hasAgreement} isSign />
          </div>
        </div>

        {/* CỘT PHẢI (Ngân hàng & Liên hệ) */}
        <div className="lg:col-span-1 flex flex-col gap-4 order-1 lg:order-2">
          
          {/* Box Tài khoản */}
          <div className="bg-white border-2 border-[#175A40] rounded-[24px] p-6 shadow-lg shadow-[#175A40]/5 relative overflow-hidden">
            <div className="flex items-center gap-2 text-[#175A40] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              Tài khoản nhận tiền đã xác minh
            </div>
            
            <div className="text-[28px] md:text-3xl font-extrabold tracking-[0.15em] text-gray-900 my-4 font-mono">
              {formatBank(data.bankAccount)}
            </div>
            
            <div className="text-[15px] font-bold text-gray-800">
              {data.bankShort || data.bankName || 'NGÂN HÀNG'} <span className="font-normal text-gray-500 mx-1">-</span> {data.bankHolder || 'ĐANG CẬP NHẬT'}
            </div>

            <div className="mt-6 bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 flex items-start gap-3">
              <div className="w-5 h-5 rounded-full border border-red-500 text-red-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">!</div>
              <p className="text-red-700 text-sm font-semibold leading-snug">
                Chỉ chuyển cọc vào đúng tài khoản này.<br/>Nếu ai đó đưa số khác — hãy dừng lại.
              </p>
            </div>
          </div>

          {/* Group Buttons */}
          <a href={`tel:${data.phoneContact}`} className="w-full bg-[#E89A3C] hover:bg-[#d6892e] text-white font-bold text-[15px] py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm">
            <PhoneCall className="w-5 h-5" />
            Liên hệ cơ sở
          </a>

          <div className="grid grid-cols-2 gap-3">
            <a href={data.facebookLink || '#'} target="_blank" className="w-full border border-gray-200 hover:bg-blue-50 hover:border-blue-200 text-blue-600 font-bold text-sm py-3 rounded-xl flex items-center justify-center transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="w-full border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold text-sm py-3 rounded-xl flex items-center justify-center transition-colors">
              <Link2 className="w-5 h-5" />
            </button>
          </div>

          <button className="w-full border border-red-200 bg-white hover:bg-red-50 text-red-600 font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors mt-2">
            <Flag className="w-4 h-4" />
            Báo cáo cơ sở này
          </button>

        </div>
      </div>
    </div>
  );
}

// Component thẻ Giấy tờ nhỏ
function PaperCard({ title, hasPaper, isId = false, isSign = false }: { title: string, hasPaper: boolean, isId?: boolean, isSign?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border ${hasPaper ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50 opacity-60'}`}>
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${hasPaper ? 'bg-[#EBF4F1]' : 'bg-gray-100'}`}>
        <FileText className={`w-6 h-6 ${hasPaper ? 'text-[#175A40]' : 'text-gray-400'}`} />
      </div>
      <div className="flex flex-col">
        <span className={`font-bold text-[15px] ${hasPaper ? 'text-gray-800' : 'text-gray-500'}`}>{title}</span>
        {hasPaper ? (
           <span className="flex items-center gap-1 text-[#175A40] text-[13px] font-bold mt-1">
             <CheckCircle2 className="w-3.5 h-3.5" />
             {isSign ? 'Đã ký' : 'Đã đối chiếu'}
           </span>
        ) : (
           <span className="text-gray-400 text-[13px] font-medium mt-1">Chưa cập nhật</span>
        )}
      </div>
    </div>
  );
}
