'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Đăng nhập thất bại');
      }

      // Đăng nhập thành công, chuyển hướng vào Dashboard
      router.push('/admin');
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <ShieldCheck className="w-10 h-10 text-[#1A6447]" />
          <span className="text-[28px] font-extrabold tracking-tight text-gray-900">
            Ok <span className="text-orange-500">Pay</span>
          </span>
          <span className="text-gray-500 font-medium ml-1 text-sm translate-y-1">admin</span>
        </div>

        {/* Login Box */}
        <div className="bg-white py-10 px-8 shadow-sm border border-gray-100 rounded-2xl sm:px-10">
          <div className="mb-8">
            <h2 className="text-xl font-extrabold text-gray-900 mb-2">Đăng nhập hệ thống</h2>
            <p className="text-sm text-gray-500">Chào mừng trở lại! Vui lòng nhập thông tin của bạn.</p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                Email / Tên đăng nhập
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1A6447] focus:border-transparent transition-shadow bg-gray-50 focus:bg-white"
                  placeholder="admin@okpay.vn"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                Mật khẩu
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1A6447] focus:border-transparent transition-shadow bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#1A6447] focus:ring-[#1A6447] border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600 font-medium">
                  Ghi nhớ tôi
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-bold text-[#1A6447] hover:text-[#15533a]">
                  Quên mật khẩu?
                </a>
              </div>
            </div>

            {/* Hiển thị lỗi (nếu có) */}
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm font-semibold rounded-lg">
                {error}
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-[#0F2922] hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F2922] transition-colors disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Đang xử lý...
                  </>
                ) : (
                  <>Đăng nhập <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </form>

        </div>
        
        {/* Footer */}
        <p className="mt-8 text-center text-xs text-gray-400 font-medium">
          &copy; 2026 Ok Pay. All rights reserved.
        </p>
      </div>
    </div>
  );
}
