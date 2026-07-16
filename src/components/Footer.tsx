import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111c18] text-white py-16 px-8 mt-auto w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <div className="flex items-center gap-2 font-bold text-2xl mb-4">
            <CheckCircle2 className="w-8 h-8 text-accent" />
            <span>Ok Pay<span className="text-sm font-normal ml-1">.vn</span></span>
          </div>
          <div className="text-xs font-bold text-accent tracking-widest mb-4">PAY WITH CONFIDENCE</div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Nền tảng xác minh cơ sở lưu trú, giúp khách kiểm tra trước khi chuyển tiền cọc qua mạng xã hội.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-white">Khách</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-white transition-colors">Cơ sở đã xác minh</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Tra cứu</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Câu hỏi thường gặp</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white">Chủ cơ sở</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-white transition-colors">Đăng ký xác minh</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Quy trình & Lợi ích</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white">Về OkPay</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-white transition-colors">Giới thiệu</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Liên hệ</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Điều khoản & Bảo mật</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 border-t border-gray-800 pt-8">
        <p>© 2026 OkPay.vn — Pay with confidence</p>
        <p>Kiểm tra trước khi chuyển tiền.</p>
      </div>
    </footer>
  );
}
