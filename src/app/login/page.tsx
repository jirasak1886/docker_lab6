'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await signIn('credentials', { email, password, redirect: false });
    if (res?.ok) {
      router.push('/dashboard');
    } else {
      setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-amber-200">
        {/* Logo/Icon */}
        <div className="text-center">
          <div className="text-6xl mb-4">🍵</div>
          <h1 className="text-3xl font-bold text-amber-900">เข้าสู่ระบบ</h1>
          <p className="text-sm text-amber-700 mt-2">ร้านชาปุงปิง</p>
        </div>

        <form onSubmit={onLogin} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="text-sm font-semibold text-amber-900"
            >
              อีเมล
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 mt-2 text-gray-900 bg-amber-50 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-semibold text-amber-900"
            >
              รหัสผ่าน
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 mt-2 text-gray-900 bg-amber-50 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              placeholder="รหัสผ่าน"
            />
          </div>
          {error && (
            <div className="p-3 text-sm text-center text-red-700 bg-red-100 border-2 border-red-300 rounded-xl">
              {error}
            </div>
          )}
          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 font-bold text-white bg-gradient-to-r from-orange-600 to-amber-700 rounded-xl hover:from-orange-700 hover:to-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              เข้าสู่ระบบ
            </button>
          </div>
        </form>

        {/* Additional Links */}
        <div className="text-center text-sm text-amber-700 pt-4 border-t border-amber-200">
          <p>
            ยังไม่มีบัญชี?{' '}
            <a href="/register" className="font-semibold text-amber-900 hover:text-orange-600 transition-colors">
              สมัครสมาชิก
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}