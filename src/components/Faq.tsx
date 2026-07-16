"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ_DATA = [
  {
    id: 1,
    question: "OkPay có thu phí của khách không?",
    answer: "Không. Việc tra cứu và kiểm tra thông tin cơ sở trên OkPay hoàn toàn miễn phí với khách."
  },
  {
    id: 2,
    question: "Làm sao biết một cơ sở đã được xác minh?",
    answer: "Khi tìm kiếm tên cơ sở hoặc số điện thoại trên OkPay.vn, bạn sẽ thấy hồ sơ của họ kèm theo Nhãn 'Đã kiểm tra thực địa'. Các cơ sở này đã được chúng tôi đến tận nơi xác minh danh tính và tài khoản ngân hàng."
  },
  {
    id: 3,
    question: "Tôi nên làm gì trước khi chuyển cọc?",
    answer: "Yêu cầu cơ sở lưu trú gửi đường link dẫn đến hồ sơ của họ trên OkPay.vn. Sau đó, đối chiếu tên, hình ảnh, và đặc biệt là Số tài khoản ngân hàng trước khi chuyển tiền."
  },
  {
    id: 4,
    question: "Tôi là chủ homestay, đăng ký thế nào?",
    answer: "Bạn có thể truy cập mục 'Chủ cơ sở', điền thông tin vào form đăng ký. Đội ngũ OkPay sẽ liên hệ lại với bạn để xếp lịch xuống kiểm tra thực địa."
  },
  {
    id: 5,
    question: "Vì sao mọi cơ sở đều phải kiểm tra thực địa?",
    answer: "Để chống lại việc kẻ gian ăn cắp hình ảnh, giấy phép kinh doanh trên mạng nhằm lập fanpage giả mạo. Việc đến tận nơi là cách duy nhất để chắc chắn cơ sở đó có thật và chủ cơ sở là người quản lý tài khoản nhận tiền."
  },
  {
    id: 6,
    question: "Nếu cơ sở đã xác minh vẫn lừa đảo thì sao?",
    answer: "OkPay có cơ chế tiếp nhận khiếu nại. Nếu có nhiều báo cáo từ người dùng kèm bằng chứng lừa đảo, chúng tôi sẽ gỡ bỏ nhãn xác minh, đưa cơ sở vào danh sách đen và hỗ trợ cung cấp thông tin cho cơ quan chức năng."
  }
];

export default function Faq() {
  const [openId, setOpenId] = useState<number | null>(1); // Mặc định mở câu 1

  const toggleOpen = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full bg-background pt-36 pb-32 px-8 min-h-screen">
      <div className="max-w-3xl mx-auto flex flex-col items-start w-full">
        <div className="text-accent font-bold text-sm tracking-wider uppercase mb-4">Câu hỏi thường gặp</div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary leading-[1.1] mb-12">
          FAQ
        </h1>

        <div className="w-full flex flex-col gap-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div 
                key={faq.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200"
              >
                <button 
                  onClick={() => toggleOpen(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors focus:outline-none"
                >
                  <span className="font-bold text-primary">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-accent shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-accent shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
