import { User, Home, Lock, CheckCircle2 } from 'lucide-react';

export default function HowWeVerify() {
  return (
    <section className="w-full bg-background pb-24 px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Cách chúng tôi xác minh</div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-6">
          Mọi cơ sở đều được kiểm tra tận nơi
        </h2>
        <p className="text-gray-700 text-lg mb-12">
          Không phân hạng, không ngoại lệ — đội ngũ OkPay đến trực tiếp từng cơ sở trước khi đăng tải.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <User className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Danh tính chủ</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Xác thực CCCD và danh tính người đại diện cơ sở.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <Home className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Cơ sở có thật</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Đội ngũ đến tận nơi, đối chiếu ảnh/video, định vị và giấy phép.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">Tài khoản khớp tên</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Tài khoản nhận tiền phải đúng tên chính chủ đã xác thực.</p>
          </div>
        </div>

        <div className="w-full bg-[#FFF9F0] border border-[#FDEBCE] rounded-xl p-6 flex items-center gap-4">
          <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
          <p className="text-amber-900 font-medium">
            Đạt cả 3 điều kiện, cơ sở mới được cấp nhãn <span className="font-bold">"Đã kiểm tra thực địa"</span> và lên website.
          </p>
        </div>

      </div>
    </section>
  );
}
