import { QrCode, TriangleAlert } from 'lucide-react';

export default function OfficialValue() {
  return (
    <section className="w-full bg-primary py-24 px-8 text-white">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Giá trị chính thức</div>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-[1.1] mb-6">
          Chỉ tin hồ sơ trên OkPay.vn
        </h2>
        <p className="text-gray-300 text-lg max-w-3xl leading-relaxed mb-12">
          Khi đặt phòng, hãy yêu cầu cơ sở gửi cho bạn đường link hoặc mã QR dẫn tới hồ sơ của họ trên OkPay.vn. Luôn kiểm tra thanh địa chỉ trình duyệt hiển thị đúng tên miền này trước khi chuyển tiền.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          
          <div className="bg-primary-light rounded-2xl p-6 md:p-8 flex items-start gap-6">
            <div className="bg-white p-3 rounded-xl shrink-0">
              <QrCode className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="text-sm text-gray-300 font-medium mb-1">Tên miền duy nhất</div>
              <h3 className="text-2xl font-bold mb-2">OkPay.vn</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Quét QR hoặc gõ đúng link chính xác.</p>
            </div>
          </div>

          <div className="border border-red-900/50 bg-red-950/20 rounded-2xl p-6 md:p-8 flex items-start gap-4">
            <TriangleAlert className="w-6 h-6 text-red-500 shrink-0 mt-1" />
            <div>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong className="text-white">Cảnh giác tên miền giả mạo.</strong> Kẻ gian có thể lập website trông giống hệt OkPay để lừa bạn. Nếu địa chỉ không phải OkPay.vn, tuyệt đối không chuyển tiền.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
