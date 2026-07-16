import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CtaOwner() {
  return (
    <section className="w-full bg-background pb-24 px-8">
      <div className="max-w-7xl mx-auto bg-primary rounded-3xl py-16 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Bạn là chủ homestay làm thật?
          </h2>
          <p className="text-gray-300 text-lg">
            Chứng minh uy tín, nổi bật giữa hàng loạt fanpage giả mạo.
          </p>
        </div>

        <Link href="#" className="shrink-0 inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-accent/90 transition-colors">
          Đăng ký xác minh
          <ArrowRight className="w-5 h-5" />
        </Link>

      </div>
    </section>
  );
}
