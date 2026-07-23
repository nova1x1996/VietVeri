'use client';

import { MapPin, Star, Building2, CheckCircle2, ShieldCheck, RefreshCcw, Info, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const FILTERS = ["Tất cả", "Đà Lạt", "Sa Pa", "Phú Quốc", "Hội An", "Ninh Bình"];

export default function VerifiedPlaces({ initialPlaces = [], currentPage = 1, totalPages = 1 }: { initialPlaces: any[], currentPage?: number, totalPages?: number }) {
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  const filteredPlaces = activeFilter === "Tất cả" 
    ? initialPlaces 
    : initialPlaces.filter(p => p.location === activeFilter);

  const getCoverImage = (imgStr: string) => {
    if (!imgStr) return null;
    if (imgStr.startsWith('[')) {
      try { const arr = JSON.parse(imgStr); return arr[0] || null; } catch(e) { return imgStr; }
    }
    return imgStr;
  };

  return (
    <div className="w-full bg-white pt-36 pb-24 px-8 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        {/* Header Section */}
        <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Cơ sở đã xác minh</div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-6">
          Chỗ ở đã được kiểm tra tận nơi
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl leading-relaxed mb-10">
          Mọi cơ sở dưới đây đều đã được đội ngũ OkPay đến trực tiếp xác minh và đối chiếu tài khoản nhận tiền.
        </p>

        {/* 3 Trust Tags */}
        <div className="flex flex-col md:flex-row gap-4 w-full mb-12">
          <div className="flex-1 bg-green-50/50 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span className="font-semibold text-gray-800 text-sm">Đã kiểm tra thực địa</span>
          </div>
          <div className="flex-1 bg-green-50/50 rounded-xl p-4 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="font-semibold text-gray-800 text-sm">Tài khoản khớp tên chủ</span>
          </div>
          <div className="flex-1 bg-green-50/50 rounded-xl p-4 flex items-center gap-3">
            <RefreshCcw className="w-5 h-5 text-primary" />
            <span className="font-semibold text-gray-800 text-sm">Theo dõi khiếu nại liên tục</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          {FILTERS.map((filter, idx) => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                activeFilter === filter 
                  ? 'bg-primary text-white border-primary' 
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-16">
          {filteredPlaces.length === 0 && (
             <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 rounded-2xl border border-gray-100">
               Không có cơ sở nào ở khu vực này!
             </div>
          )}
          {filteredPlaces.map((place) => {
            const coverImage = getCoverImage(place.image);
            return (
            <div key={place.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
              
              {/* Image Placeholder */}
              <div className="w-full h-56 bg-[#F9F8F6] relative flex items-center justify-center">
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm z-10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-bold text-gray-800">Đã kiểm tra thực địa</span>
                </div>
                {coverImage ? (
                  <img src={coverImage} alt={place.name} className="w-full h-full object-cover absolute inset-0" />
                ) : (
                  <Building2 className="w-12 h-12 text-primary/30" strokeWidth={1.5} />
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col grow">
                <h3 className="font-extrabold text-xl text-primary mb-2">{place.name}</h3>
                <div className="flex items-center gap-1.5 text-gray-500 mb-6">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">{place.location}</span>
                </div>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1.5 text-accent font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{place.rating}</span>
                  </div>
                  <Link href={place.suffix ? `/verified/${place.suffix}` : "#"} className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                    Xem chi tiết <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          )})}
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mb-16 w-full">
            {currentPage > 1 ? (
              <Link href={`/verified?page=${currentPage - 1}`} className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-bold text-sm transition-colors">
                Trang trước
              </Link>
            ) : (
              <span className="px-4 py-2 border border-gray-100 text-gray-300 rounded-lg cursor-not-allowed font-bold text-sm">
                Trang trước
              </span>
            )}
            
            <span className="px-4 py-2 font-bold text-[#175A40] bg-[#EBF4F1] rounded-lg text-sm">
              Trang {currentPage} / {totalPages}
            </span>

            {currentPage < totalPages ? (
              <Link href={`/verified?page=${currentPage + 1}`} className="px-4 py-2 border border-[#175A40] text-[#175A40] rounded-lg hover:bg-[#EBF4F1] font-bold text-sm transition-colors">
                Trang sau
              </Link>
            ) : (
              <span className="px-4 py-2 border border-gray-100 text-gray-300 rounded-lg cursor-not-allowed font-bold text-sm">
                Trang sau
              </span>
            )}
          </div>
        )}

        {/* Info Banner */}
        <div className="w-full bg-[#EBF4F1] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-primary shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed font-medium">
              Giai đoạn đầu, số lượng cơ sở còn ít vì mỗi nơi đều phải qua kiểm tra thực địa. Danh sách sẽ tăng dần. <br/>
              Bạn là chủ cơ sở?
            </p>
          </div>
          <Link href="#" className="shrink-0 text-accent font-bold border-b border-accent pb-0.5 hover:text-accent/80 hover:border-accent/80 transition-colors">
            Đăng ký để xuất hiện ở đây →
          </Link>
        </div>

      </div>
    </div>
  );
}
