'use client';

import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      {/* HEADER */}
      <header className="w-full max-w-5xl flex justify-between items-center py-4 border-b">
        <h1 className="text-xl font-bold">Kentsel Dönüşüm Portalı</h1>
        <div>
          <SignedOut>
            <div className="flex gap-4">
              <SignInButton mode="modal">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Giriş Yap
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Kayıt Ol
                </button>
              </SignUpButton>
            </div>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex flex-col gap-8 row-start-2 items-center text-center max-w-4xl w-full">
        <div className="flex flex-col gap-4 items-center">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Kentsel Dönüşüm Fırsatlarını Keşfedin
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Arsa ve konut sahipleri ilanlarını ücretsiz eklesin, onaylı müteahhitler projeleri incelesin.
          </p>
        </div>

        {/* MOCK ILAN KARTI (Örnek Görünüm) */}
        <div className="w-full border rounded-xl p-6 shadow-sm bg-white text-left mt-4">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Konum: İstanbul / Kadıköy
            </span>
            <span className="text-xs text-gray-400">Yeni İlan</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 uppercase font-semibold">İl / İlçe</p>
              <p className="font-bold text-gray-800">İstanbul / Kadıköy</p>
            </div>
            
            {/* GİZLİ VERİ ALANI */}
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex flex-col justify-center">
              <p className="text-xs text-amber-800 uppercase font-semibold">Pafta / Parsel / Detaylar</p>
              <p className="text-sm text-amber-900 font-medium mt-1">
                🔒 Bu alan sadece **Plus Üye (Müteahhit)** kullanıcılara açıktır.
              </p>
            </div>
          </div>

          <SignedOut>
            <div className="mt-4 p-4 bg-gray-100 rounded-lg text-center">
              <p className="text-sm text-gray-600 mb-2">Detayları görmek veya ilan eklemek için giriş yapın.</p>
              <SignInButton mode="modal">
                <button className="text-sm font-semibold text-blue-600 hover:underline">
                  Giriş Yap / Kayıt Ol &rarr;
                </button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="mt-4 flex justify-end">
              <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm rounded-lg transition-colors">
                Plus Üyeliğe Yükselt (Vergi Levhası Doğrula)
              </button>
            </div>
          </SignedIn>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-sm text-gray-500">
        © {new Date().getFullYear()} Kentsel Dönüşüm Portalı. Tüm hakları saklıdır.
      </footer>
    </div>
  );
}