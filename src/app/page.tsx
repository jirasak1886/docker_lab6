// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* LEFT: Text block */}
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-amber-900 leading-tight">
              ชาชงสด
            </h1>

            <div className="mt-4 inline-block bg-gradient-to-r from-orange-600 to-amber-700 rounded-2xl px-6 py-4 shadow-lg">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-50">
                ร้านชาปุงปิง
              </span>
            </div>

            <p className="mt-8 text-2xl font-bold text-amber-950">ชาคุณภาพ</p>
            <p className="text-lg sm:text-xl text-amber-800">จากใบชาชั้นเลิศ ชงสดใหม่ทุกแก้ว</p>
            
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105">
                สั่งชาเลย
              </button>
              <button className="px-8 py-3 bg-white hover:bg-amber-50 text-amber-900 font-bold rounded-full shadow-md border-2 border-amber-300 transition-all duration-300 hover:shadow-lg hover:scale-105">
                ดูเมนู
              </button>
            </div>

            {/* Tea leaves decoration */}
            <div className="mt-8 flex items-center gap-3 text-amber-700">
              <span className="text-3xl">🍵</span>
              <span className="text-sm font-medium">ชงด้วยใจ ส่งความสุขในทุกแก้ว</span>
            </div>
          </div>

          {/* RIGHT: Illustration */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl opacity-20 blur-2xl"></div>
              <Image
                src="/img/tea.jpg"
                alt="ชาสดใหม่จากร้านชาปุงปิง"
                width={800}
                height={600}
                className="relative w-full max-w-lg h-auto rounded-3xl shadow-2xl border-4 border-amber-200"
                priority
              />
            </div>
          </div>
        </div>

        {/* Tea-themed decorative elements */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-md">
            <div className="text-4xl mb-2">☕</div>
            <p className="text-sm font-semibold text-amber-900">ชาหอมกรุ่น</p>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-md">
            <div className="text-4xl mb-2">🫖</div>
            <p className="text-sm font-semibold text-amber-900">ชงสดใหม่</p>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-md">
            <div className="text-4xl mb-2">🌿</div>
            <p className="text-sm font-semibold text-amber-900">ใบชาคัดสรร</p>
          </div>
        </div>
      </section>
    </main>
  );
}