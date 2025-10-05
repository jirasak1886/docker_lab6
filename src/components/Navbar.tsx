'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold hover:text-amber-100 transition-colors flex items-center gap-2">
          <span className="text-3xl">🍵</span>
          ร้านชา
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-amber-100 transition-colors font-medium">หน้าแรก</Link>
          {session ? (
            <>
              <Link href="/dashboard" className="hover:text-amber-100 transition-colors font-medium">แดชบอร์ด</Link>
              {session.user?.role === 'ADMIN' && (
                <Link href="/admin" className="hover:text-amber-100 transition-colors font-medium">ผู้ดูแลระบบ</Link>
              )}
              <Link href="/profile" className="hover:text-amber-100 transition-colors font-medium">โปรไฟล์</Link>
              <button 
                onClick={() => signOut({ callbackUrl: "/login" })} 
                className="bg-amber-900 hover:bg-amber-950 px-5 py-2 rounded-full font-semibold transition-all duration-300 hover:shadow-md"
              >
                ออกจากระบบ
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-amber-100 transition-colors font-medium">เข้าสู่ระบบ</Link>
             
            </>
          )}
        </div>
      </div>
    </nav>
  );
}