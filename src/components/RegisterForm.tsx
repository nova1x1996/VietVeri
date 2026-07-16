import { ClipboardList, Send } from 'lucide-react';

export default function RegisterForm() {
  return (
    <div className="w-full bg-background min-h-screen pt-36 pb-32 px-4 md:px-8">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        
        {/* Header Text */}
        <div className="w-full flex flex-col items-start mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-800 mb-6 shadow-sm">
            <ClipboardList className="w-4 h-4 text-primary" />
            <span>Đăng ký kiểm tra thực địa</span>
          </div>
          <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
            Điền thông tin bên dưới. Đội ngũ OkPay sẽ liên hệ sắp lịch đến kiểm tra trực tiếp trước khi đăng tải.
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col gap-6">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-primary">Tên cơ sở lưu trú</label>
            <input type="text" placeholder="Vd: Pine Hill Homestay" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Loại hình</label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800 bg-white appearance-none">
                <option>Homestay</option>
                <option>Khách sạn</option>
                <option>Resort</option>
                <option>Villa</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Tỉnh / thành</label>
              <input type="text" placeholder="Vd: Lâm Đồng" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-primary">Địa chỉ cơ sở</label>
            <input type="text" placeholder="Số nhà, đường, phường/xã" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Người đại diện</label>
              <input type="text" placeholder="Họ và tên" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Số CCCD</label>
              <input type="text" placeholder="Số căn cước công dân" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Số điện thoại</label>
              <input type="tel" placeholder="09xx xxx xxx" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Email</label>
              <input type="email" placeholder="email@vidu.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Số tài khoản nhận tiền</label>
              <input type="text" placeholder="Số tài khoản" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-primary">Ngân hàng</label>
              <input type="text" placeholder="Vd: Vietcombank" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-primary">Tên chủ tài khoản</label>
            <input type="text" placeholder="Phải trùng tên người đại diện đã xác thực" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-primary">Link fanpage / Zalo (nếu có)</label>
            <input type="url" placeholder="https://facebook.com/..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-primary">Ghi chú</label>
            <textarea placeholder="Thông tin thêm về cơ sở..." rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-800 resize-none"></textarea>
          </div>

          <div className="flex items-start gap-3 mt-2">
            <input type="checkbox" className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer shrink-0" />
            <span className="text-sm text-gray-600 leading-relaxed">
              Tôi đồng ý cho OkPay đến kiểm tra thực địa và đăng tải thông tin cơ sở theo Biên bản thỏa thuận, và xác nhận thông tin cung cấp là trung thực.
            </span>
          </div>

          <button className="w-full mt-4 bg-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 shadow-sm">
            <Send className="w-5 h-5" />
            Gửi đăng ký
          </button>
          
          <p className="text-center text-xs text-gray-500 font-medium mt-2">
            Miễn phí đăng ký. Cơ sở chỉ lên website sau khi đạt kiểm tra thực địa.
          </p>

        </div>
      </div>
    </div>
  );
}
