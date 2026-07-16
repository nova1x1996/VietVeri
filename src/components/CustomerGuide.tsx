import { ShieldAlert } from 'lucide-react';

export default function CustomerGuide() {
  return (
    <section className="w-full bg-background py-24 px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Hướng dẫn cho khách</div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-6">
          Tôi phải làm gì tiếp theo?
        </h2>
        <p className="text-gray-700 text-lg mb-16">
          3 bước đơn giản để chuyển cọc an toàn.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-start h-full">
            <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg mb-6">1</div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Yêu cầu link tới OkPay.vn</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Yêu cầu cơ sở lưu trú cung cấp đường link dẫn tới hồ sơ của họ trên OkPay.vn.
            </p>
            <div className="mt-auto w-full bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 text-red-800 text-xs leading-relaxed">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <p>
                <strong className="block mb-1">Cảnh giác tên miền giả mạo.</strong> 
                Kẻ gian có thể lập website trông giống hệt OkPay để lừa bạn. Nếu địa chỉ không phải OkPay.vn, tuyệt đối không truy cập.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-start h-full">
            <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg mb-6">2</div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Đối chiếu thông tin</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Kiểm tra tên cơ sở lưu trú, hình ảnh và tài khoản ngân hàng. Nếu phát hiện có sự khác biệt, bạn không thực hiện thanh toán — hãy yêu cầu chủ cơ sở làm việc với OkPay để cập nhật thông tin.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-start h-full">
            <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg mb-6">3</div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Nghi ngờ? Báo cáo ngay</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Sau khi thanh toán, nếu nghi ngờ lừa đảo, bạn hãy báo cáo cho chúng tôi ngay. OkPay có đội ngũ tiếp nhận và xử lý kịp thời.
            </p>
            <button className="mt-auto w-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-primary font-bold text-sm hover:bg-gray-50 transition-colors">
              <ShieldAlert className="w-4 h-4 text-primary" />
              Báo cáo lừa đảo
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
