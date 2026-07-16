import { AlertCircle, Copy, MessageSquareWarning } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="w-full bg-background pb-24 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        
        {/* Left Column - Content */}
        <div>
          <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Vì sao cần OkPay</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-6">
            Mỗi mùa du lịch là một mùa lừa đảo
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-md">
            Kẻ gian lập fanpage giả mạo khách sạn, resort, homestay; chạy quảng cáo và bình luận ảo để tạo uy tín, rồi dụ khách chuyển cọc và biến mất.
          </p>
        </div>

        {/* Right Column - Cards */}
        <div className="flex flex-col gap-4">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-200 flex gap-4">
            <div className="text-red-500 mt-1"><AlertCircle className="w-6 h-6" /></div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Chuyển cọc rồi mất trắng</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Khách chuyển tiền vào tài khoản lạ, fanpage chặn liên lạc ngay sau đó.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
            <div className="text-red-500 mt-1"><Copy className="w-6 h-6" /></div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Fanpage sao chép y hệt</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Lấy ảnh thật của cơ sở, dựng trang giả khó phân biệt bằng mắt thường.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
            <div className="text-red-500 mt-1"><MessageSquareWarning className="w-6 h-6" /></div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Bẫy "chuyển sai cú pháp"</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Viện cớ sai nội dung để ép khách chuyển thêm lần nữa.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
