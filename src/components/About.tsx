import { Info, MapPin, Lock, Scale } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-[#EBF4F1] to-[#FFF6EB] pt-36 pb-24 px-8">
        <div className="max-w-4xl mx-auto flex flex-col items-start w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-800 mb-8 shadow-sm">
            <Info className="w-4 h-4 text-primary" />
            <span>Về chúng tôi</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-6 tracking-tight">
            Giúp người Việt chuyển cọc an tâm
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl leading-relaxed">
            OkPay sinh ra để chấm dứt nỗi lo mất tiền oan khi đặt phòng qua mạng xã hội.
          </p>
        </div>
      </section>

      {/* Article Content */}
      <section className="w-full bg-white py-24 px-8">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 text-lg text-gray-600 leading-relaxed">
          <p>
            Mỗi mùa du lịch, hàng loạt fanpage giả mạo khách sạn, homestay mọc lên, dụ khách chuyển cọc rồi biến mất. Nạn nhân mất tiền, cơ sở làm thật mất uy tín, cả ngành du lịch mất niềm tin.
          </p>

          <div>
            <h2 className="text-2xl font-extrabold text-primary mb-4">Cách OkPay làm khác</h2>
            <p>
              Chúng tôi không xác minh từ xa. Đội ngũ OkPay đến tận nơi từng cơ sở, gặp chủ, đối chiếu giấy tờ và tài khoản nhận tiền. Chỉ cơ sở đạt cả ba điều kiện — danh tính chủ, cơ sở có thật, tài khoản khớp tên — mới được cấp nhãn "Đã kiểm tra thực địa" và hiển thị trên OkPay.vn.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-primary mb-4">Cam kết của chúng tôi</h2>
            <p>
              Minh bạch, trung thực và bảo mật. Chúng tôi chỉ công khai thông tin cơ sở đã đồng ý, và không tiết lộ dữ liệu cá nhân trừ khi có yêu cầu hợp pháp của cơ quan chức năng.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full bg-background py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
              <MapPin className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-extrabold text-primary mb-4">Thực địa 100%</h3>
            <p className="text-gray-600 leading-relaxed text-lg">Mọi cơ sở đều được đến tận nơi kiểm tra, không ngoại lệ.</p>
          </div>

          <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
              <Lock className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-extrabold text-primary mb-4">Bảo mật</h3>
            <p className="text-gray-600 leading-relaxed text-lg">Dữ liệu cá nhân được mã hóa, không chia sẻ trái phép.</p>
          </div>

          <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
              <Scale className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-extrabold text-primary mb-4">Trung lập</h3>
            <p className="text-gray-600 leading-relaxed text-lg">Thông tin minh bạch, có cơ chế khiếu nại và gỡ niêm yết.</p>
          </div>

        </div>
      </section>

    </div>
  );
}
