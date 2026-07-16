import { ClipboardList, Calendar, Home, Flag, ArrowRight, Check, Plus, AlarmClock, BarChart3, Clock, ShieldCheck } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* 4 Thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-5">
            <ClipboardList className="w-4 h-4 text-blue-500" />
          </div>
          <div className="flex flex-col">
            <div className="text-[34px] font-extrabold text-gray-900 leading-none mb-1.5">8</div>
            <div className="text-[13px] font-semibold text-gray-600 mb-1">Đăng ký chờ duyệt</div>
            <div className="text-[12px] font-bold text-blue-500">+3 hôm nay</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col">
          <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center mb-5">
            <Calendar className="w-4 h-4 text-orange-500" />
          </div>
          <div className="flex flex-col">
            <div className="text-[34px] font-extrabold text-gray-900 leading-none mb-1.5">3</div>
            <div className="text-[13px] font-semibold text-gray-600 mb-1">Lịch kiểm tra hôm nay</div>
            <div className="text-[12px] font-bold text-orange-500">Đà Lạt · Sa Pa</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col">
          <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center mb-5">
            <Home className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-col">
            <div className="text-[34px] font-extrabold text-gray-900 leading-none mb-1.5">1.204</div>
            <div className="text-[13px] font-semibold text-gray-600 mb-1">Cơ sở đang hiển thị</div>
            <div className="text-[12px] font-bold text-primary">+12 tuần này</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center mb-5">
            <Flag className="w-4 h-4 text-red-500" />
          </div>
          <div className="flex flex-col">
            <div className="text-[34px] font-extrabold text-gray-900 leading-none mb-1.5">5</div>
            <div className="text-[13px] font-semibold text-gray-600 mb-1">Báo cáo mới</div>
            <div className="text-[12px] font-bold text-red-500">Cần xử lý</div>
          </div>
        </div>

      </div>

      {/* Phần dưới (2 cột) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cột trái: Cần xử lý ngay (Chiếm 2 phần) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <AlarmClock className="w-4 h-4 text-gray-600" />
              <h2 className="text-[14px] font-bold text-gray-800">Cần xử lý ngay</h2>
            </div>
            <button className="text-[12px] font-bold text-[#1A6447] hover:text-[#1A6447]/80 flex items-center gap-1 transition-colors">
              Xem tất cả <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          
          <div className="flex flex-col">
            
            {/* Item 1 */}
            <div className="p-5 grid grid-cols-12 items-center hover:bg-gray-50/50 transition-colors border-b border-gray-100">
              <div className="col-span-6 flex flex-col">
                <span className="font-bold text-gray-800 text-[13px]">Mây Retreat</span>
                <span className="text-[12px] text-gray-500 mt-0.5">Đăng ký · Sa Pa</span>
              </div>
              <div className="col-span-3 flex justify-start">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold">Mới</span>
              </div>
              <div className="col-span-3 flex justify-end">
                <button className="px-4 py-1.5 rounded-[2rem] border border-[#1A6447] text-[#1A6447] text-[12px] font-bold hover:bg-[#1A6447]/5 transition-colors w-[80px] text-center">
                  Xử lý
                </button>
              </div>
            </div>

            {/* Item 2 */}
            <div className="p-5 grid grid-cols-12 items-center hover:bg-gray-50/50 transition-colors border-b border-gray-100">
              <div className="col-span-6 flex flex-col">
                <span className="font-bold text-gray-800 text-[13px]">9988 7766 554 — MB Bank</span>
                <span className="text-[12px] text-gray-500 mt-0.5">Báo cáo lừa đảo · 5 tố cáo</span>
              </div>
              <div className="col-span-3 flex justify-start">
                <span className="px-3 py-1 rounded-full bg-red-50 text-red-500 text-[11px] font-bold">Báo cáo</span>
              </div>
              <div className="col-span-3 flex justify-end">
                <button className="px-4 py-1.5 rounded-[2rem] border border-red-500 text-red-500 text-[12px] font-bold hover:bg-red-50 transition-colors w-[80px] text-center">
                  Xem
                </button>
              </div>
            </div>

            {/* Item 3 */}
            <div className="p-5 grid grid-cols-12 items-center hover:bg-gray-50/50 transition-colors border-b border-gray-100">
              <div className="col-span-6 flex flex-col">
                <span className="font-bold text-gray-800 text-[13px]">An Hội Garden</span>
                <span className="text-[12px] text-gray-500 mt-0.5">Đã hẹn kiểm tra hôm nay</span>
              </div>
              <div className="col-span-3 flex justify-start">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-500 text-[11px] font-bold">Đã hẹn</span>
              </div>
              <div className="col-span-3 flex justify-end">
                <button className="px-4 py-1.5 rounded-[2rem] bg-[#1A6447] text-white text-[12px] font-bold hover:bg-[#15533a] transition-colors w-[80px] text-center">
                  Kiểm tra
                </button>
              </div>
            </div>

            {/* Item 4 */}
            <div className="p-5 grid grid-cols-12 items-center hover:bg-gray-50/50 transition-colors">
              <div className="col-span-6 flex flex-col">
                <span className="font-bold text-gray-800 text-[13px]">Sương Mai Homestay</span>
                <span className="text-[12px] text-gray-500 mt-0.5">Nhãn sắp hết hạn (5 ngày)</span>
              </div>
              <div className="col-span-3 flex justify-start">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-500 text-[11px] font-bold">Gia hạn</span>
              </div>
              <div className="col-span-3 flex justify-end">
                <button className="px-4 py-1.5 rounded-[2rem] border border-gray-400 text-gray-700 text-[12px] font-bold hover:bg-gray-50 transition-colors w-[80px] text-center">
                  Xem
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Cột phải (Chiếm 1 phần) */}
        <div className="flex flex-col gap-5">
          
          {/* Lượt tra cứu chart mockup */}
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col h-[200px]">
            <h2 className="text-[13px] font-bold text-gray-800 flex items-center gap-2 mb-6">
              <BarChart3 className="w-4 h-4 text-gray-500" />
              Lượt tra cứu 7 ngày
            </h2>
            <div className="flex-1 flex items-end justify-between gap-1.5 mt-auto px-2">
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">2.1k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[40px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">T2</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">2.7k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[55px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">T3</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">1.9k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[30px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">T4</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">3.2k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[70px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">T5</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">2.5k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[45px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">T6</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-[#1A6447] font-bold">3.7k</span>
                <div className="w-full bg-[#1A6447] rounded-t-sm h-[85px]"></div>
                <span className="text-[10px] text-[#1A6447] font-bold">T7</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 w-full">
                <span className="text-[10px] text-gray-400 font-bold">2.3k</span>
                <div className="w-full bg-[#EBF4F1] rounded-t-sm h-[40px]"></div>
                <span className="text-[10px] text-gray-400 font-bold">CN</span>
              </div>
            </div>
          </div>

          {/* Hoạt động gần đây */}
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col flex-1 h-[210px]">
            <h2 className="text-[13px] font-bold text-gray-800 flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-gray-500" />
              Hoạt động
            </h2>
            
            <div className="flex flex-col gap-4 mt-1">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-[#1A6447]" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[13px] text-gray-700"><span className="font-bold text-gray-900">NV. Hùng</span> đã duyệt <span className="font-bold text-gray-900">Pine Hill Homestay</span></p>
                  <span className="text-[11px] text-gray-400 mt-0.5">15 phút trước</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Flag className="w-3 h-3 text-red-500" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[13px] text-gray-700">Báo cáo mới về <span className="font-bold text-gray-900">TK 9988...554</span></p>
                  <span className="text-[11px] text-gray-400 mt-0.5">1 giờ trước</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Plus className="w-3 h-3 text-blue-500" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[13px] text-gray-700">Đăng ký mới: <span className="font-bold text-gray-900">Mây Retreat</span></p>
                  <span className="text-[11px] text-gray-400 mt-0.5">2 giờ trước</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
