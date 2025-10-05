'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AdminStats {
  userCount: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    if (session?.user?.role === 'ADMIN') {
      const fetchStats = async () => {
        try {
          const res = await fetch('/api/admin/stats');
          if (res.ok) {
            const data = await res.json();
            setStats(data);
          }
        } catch (error) {
          console.error("Failed to fetch admin stats:", error);
        }
      };
      fetchStats();
    }
  }, [session]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🍵</div>
          <p className="text-xl font-semibold text-amber-900">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border-2 border-amber-200">
          <div className="text-6xl mb-4">🔒</div>
          <p className="text-xl font-semibold text-amber-900">กรุณาเข้าสู่ระบบ</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🍵</div>
          <h1 className="text-4xl font-bold text-amber-900 mb-3">แดshboard ร้านชา</h1>
          <div className="space-y-1">
            <p className="text-2xl font-semibold text-amber-800">
              ยินดีต้อนรับ, {session?.user?.name || session?.user?.email}
            </p>
            <p className="text-lg text-amber-700">นี่คือหน้าแดชบอร์ดของคุณ</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* User Info Card */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">👤</span>
              <h2 className="text-xl font-bold text-amber-900">ข้อมูลผู้ใช้</h2>
            </div>
            <div className="space-y-3">
              <p className="text-amber-900">
                <span className="font-semibold">ชื่อ:</span> {session?.user?.name || 'N/A'}
              </p>
              <p className="text-amber-900">
                <span className="font-semibold">อีเมล:</span> {session?.user?.email}
              </p>
              <p className="text-amber-900">
                <span className="font-semibold">บทบาท:</span>{' '}
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-600 to-amber-700 text-white text-sm font-bold rounded-full">
                  {session?.user?.role}
                </span>
              </p>
            </div>
          </div>

          {/* Admin-specific cards */}
          {session?.user?.role === 'ADMIN' && (
            <>
              {/* User Count Card */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">📊</span>
                  <h2 className="text-xl font-bold text-amber-900">สถิติระบบ</h2>
                </div>
                <div className="text-center py-4">
                  <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-700">
                    {stats ? stats.userCount : '...'}
                  </p>
                  <p className="text-sm text-amber-700 mt-2 font-medium">ผู้ใช้ทั้งหมดในระบบ</p>
                </div>
              </div>

              {/* User Management Card */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">⚙️</span>
                  <h2 className="text-xl font-bold text-amber-900">การจัดการ</h2>
                </div>
                <p className="text-amber-800 mb-6">จัดการผู้ใช้และบทบาท</p>
                <Link
                  href="/admin"
                  className="block w-full text-center px-4 py-3 font-bold text-white bg-gradient-to-r from-orange-600 to-amber-700 rounded-xl hover:from-orange-700 hover:to-amber-800 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                >
                  ไปที่หน้าจัดการผู้ใช้
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}