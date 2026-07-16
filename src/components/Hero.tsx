import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-full bg-background pt-36 pb-24 px-8">
      <div className="max-w-4xl mx-auto flex flex-col items-start">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-800 mb-8 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>Pay with confidence — chuyển cọc an tâm</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-6 tracking-tight">
          Kiểm tra trước khi chuyển tiền cọc đặt phòng
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-700 font-medium mb-10 max-w-3xl leading-relaxed">
          OkPay đến tận nơi kiểm tra từng homestay, khách sạn bán phòng qua Facebook & Zalo — để bạn không bao giờ chuyển cọc cho fanpage giả mạo.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <Link href="#" className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-accent/90 transition-colors w-full sm:w-auto shadow-sm">
            Đăng ký xác minh cơ sở
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="#" className="inline-flex items-center justify-center gap-2 bg-white text-primary border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 hover:border-primary transition-all w-full sm:w-auto shadow-sm">
            Vì sao cần OkPay
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row items-center gap-6 text-sm font-semibold text-gray-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>100% kiểm tra thực địa</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>Tài khoản nhận tiền chính chủ</span>
          </div>
        </div>

      </div>
    </section>
  );
}
