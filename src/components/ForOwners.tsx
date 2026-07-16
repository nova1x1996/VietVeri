import { UserCircle, ArrowRight, TrendingUp, CheckCircle2, QrCode, Check } from 'lucide-react';
import Link from 'next/link';
import CtaOwner from './CtaOwner';

export default function ForOwners() {
  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full bg-background pt-36 pb-24 px-8">
        <div className="max-w-4xl mx-auto flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-800 mb-8 shadow-sm">
            <UserCircle className="w-4 h-4 text-primary" />
            <span>Dành cho chủ cơ sở lưu trú</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-6 tracking-tight">
            Chứng minh bạn là cơ sở thật
          </h1>
          <p className="text-lg md:text-xl text-gray-700 font-medium mb-10 max-w-3xl leading-relaxed">
            Khách ngày càng e dè vì lừa đảo. Nhãn "Đã kiểm tra thực địa" của OkPay giúp bạn chốt khách nhanh hơn và nổi bật giữa các fanpage giả mạo.
          </p>
          <Link href="#" className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-accent/90 transition-colors shadow-sm">
            Đăng ký xác minh
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Lợi ích */}
      <section className="w-full bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-start">
          <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Lợi ích</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.1] mb-12">
            Vì sao nên có nhãn OkPay
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Chốt khách nhanh hơn</h3>
              <p className="text-gray-600 leading-relaxed">Khách thấy nhãn sẽ yên tâm chuyển cọc, giảm do dự và mất khách.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Nổi bật giữa hàng giả</h3>
              <p className="text-gray-600 leading-relaxed">Tách biệt rõ ràng khỏi fanpage mạo danh đang lấy ảnh và tên của bạn.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                <QrCode className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Nhãn & QR chính chủ</h3>
              <p className="text-gray-600 leading-relaxed">Gắn lên fanpage, Zalo để khách quét và đối chiếu đúng tài khoản nhận tiền.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quy trình */}
      <section className="w-full bg-[#F3F8F6] py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-start">
          <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Quy trình</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-12">
            Bốn bước để được cấp nhãn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[
              { step: 1, title: "Đăng ký", desc: "Khai báo thông tin cơ sở và tài khoản ngân hàng nhận tiền." },
              { step: 2, title: "Ký xác nhận", desc: "Ký giấy đồng ý niêm yết và cam kết giao dịch trung thực." },
              { step: 3, title: "Kiểm tra thực địa", desc: "Đội ngũ OkPay đến tận nơi xác minh cơ sở và danh tính chủ." },
              { step: 4, title: "Nhận nhãn", desc: "Cơ sở lên website, nhận nhãn tin cậy + mã QR để gắn lên kênh bán." },
            ].map((item) => (
              <div key={item.step} className="bg-white p-8 rounded-3xl shadow-sm flex flex-col">
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg mb-6">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chi phí */}
      <section className="w-full bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-start">
          <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Chi phí</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-6">
            Minh bạch, không phí ẩn
          </h2>
          <p className="text-gray-600 text-lg mb-16">
            Đăng ký miễn phí. Chỉ trả phí khi cơ sở đạt kiểm tra thực địa và lên website.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full items-stretch">
            
            {/* Gói 1 */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200 flex flex-col h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Đăng ký</h3>
              <div className="text-3xl font-extrabold text-primary text-center mb-1">Miễn phí</div>
              <div className="text-sm text-gray-500 text-center mb-8 pb-8 border-b border-gray-100">Gửi hồ sơ & xét duyệt</div>
              <ul className="flex flex-col gap-4 mb-8 grow">
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Khai báo thông tin cơ sở</span></li>
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Tư vấn trước kiểm tra</span></li>
              </ul>
              <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-gray-50 transition-colors">Bắt đầu</button>
            </div>

            {/* Gói 2 - Nổi bật */}
            <div className="bg-white p-8 rounded-3xl border-2 border-accent shadow-lg flex flex-col h-full relative">
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Kiểm tra thực địa</h3>
              <div className="text-3xl font-extrabold text-primary text-center mb-1">≈ 500.000đ</div>
              <div className="text-sm text-gray-500 text-center mb-8 pb-8 border-b border-gray-100">một lần / cơ sở</div>
              <ul className="flex flex-col gap-4 mb-8 grow">
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Đội ngũ đến tận nơi</span></li>
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Đối chiếu giấy tờ & tài khoản</span></li>
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Cấp nhãn + mã QR</span></li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-accent text-white font-bold hover:bg-accent/90 transition-colors">Đăng ký xác minh</button>
            </div>

            {/* Gói 3 */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200 flex flex-col h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Duy trì nhãn</h3>
              <div className="text-3xl font-extrabold text-primary text-center mb-1">≈ 300.000đ</div>
              <div className="text-sm text-gray-500 text-center mb-8 pb-8 border-b border-gray-100">mỗi năm</div>
              <ul className="flex flex-col gap-4 mb-8 grow">
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Giữ hồ sơ trên website</span></li>
                <li className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span className="text-sm text-gray-600">Theo dõi & xử lý khiếu nại</span></li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-colors">Liên hệ</button>
            </div>

          </div>
          <p className="text-xs text-gray-400 mt-6">* Mức phí mang tính tham khảo cho giai đoạn thí điểm, có thể thay đổi theo khu vực.</p>
        </div>
      </section>

      {/* Re-use CTA Owner Component (Banner Xanh Dưới cùng) */}
      <CtaOwner />

    </div>
  );
}
