"use client";

import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export default function Home() {
  const { isSignedIn, isLoaded } = useUser();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans">
      {/* Üst Menü (Navbar) */}
      <header className="border-b border-slate-800 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent flex items-center gap-2">
          🏗️ DÖNÜŞÜM PORTALI
        </div>

        <div className="flex items-center gap-4">
          {!isLoaded ? (
            <div className="text-sm text-slate-500">Yükleniyor...</div>
          ) : !isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="px-4 py-2 text-sm text-slate-300 hover:text-white transition cursor-pointer">
                  Giriş Yap
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-4 py-2 text-sm bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-medium transition shadow-lg shadow-orange-500/20 cursor-pointer">
                  Kayıt Ol
                </button>
              </SignUpButton>
            </>
          ) : (
            <>
              <a
                href="/ilan-ekle"
                className="px-4 py-2 text-sm bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition"
              >
                + Ücretsiz İlan Ver
              </a>
              <UserButton afterSignOutUrl="/" />
            </>
          )}
        </div>
      </header>

      {/* Ana Başlık Alanı */}
      <main className="max-w-5xl mx-auto px-6 py-16 text-center flex-1 flex flex-col justify-center items-center">
        <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-6">
          🚀 Türkiye'nin Kentsel Dönüşüm Gayrimenkul Ağı
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Kentsel Dönüşüm Evinizi Ekleyin, <br />
          <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Onaylı Müteahhitlerle
          </span>{" "}
          Buluşun
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12">
          Ev ve arsa sahipleri pafta/parsel detaylarıyla ücretsiz ilan ekler. Müteahhitler belge doğrulaması ve Plus üyelik ile kentsel dönüşüm fırsatlarına erişir.
        </p>

        {/* Rol Tanım Kartları */}
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
          {/* Mülk Sahibi */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-left relative">
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-semibold">
              Ev / Arsa Sahipleri
            </span>
            <h3 className="text-2xl font-bold mt-4 mb-2">Ücretsiz İlan Ekle</h3>
            <p className="text-slate-400 text-sm mb-6">
              Dönüşüme girecek mülkünüzün il, ilçe, ada, pafta ve parsel bilgilerini hemen ücretsiz paylaşın.
            </p>
            <ul className="space-y-3 text-sm text-slate-300 mb-8">
              <li className="flex items-center">✓ Tamamen ücretsiz ilan verme</li>
              <li className="flex items-center">✓ Doğrudan onaylı müteahhitlere ulaşma</li>
              <li className="flex items-center">✓ Mülkünüzün değerini katlama</li>
            </ul>
            <SignUpButton mode="modal">
              <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition cursor-pointer">
                Hemen Ücretsiz İlan Ver
              </button>
            </SignUpButton>
          </div>

          {/* Müteahhit (Plus) */}
          <div className="bg-slate-900 border-2 border-orange-500 rounded-2xl p-8 text-left relative shadow-2xl shadow-orange-500/10">
            <span className="absolute -top-3 right-6 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Müteahhit Özel
            </span>
            <span className="text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full font-semibold">
              İnşaat Firmaları
            </span>
            <h3 className="text-2xl font-bold mt-4 mb-2">Plus Müteahhit Üyeliği</h3>
            <p className="text-slate-400 text-sm mb-6">
              Müteahhitlik belgeniz ve vergi levhanız onaylandıktan sonra tüm pafta/parsel detaylarına erişin.
            </p>
            <ul className="space-y-3 text-sm text-slate-300 mb-8">
              <li className="flex items-center">✓ Tüm Pafta / Ada / Parsel verilerine erişim</li>
              <li className="flex items-center">✓ Doğrulanmış Mülk Sahibi İletişim Bilgileri</li>
              <li className="flex items-center">✓ Belge Onaylı Güvenli VIP Network</li>
            </ul>
            <SignUpButton mode="modal">
              <button className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-xl transition shadow-lg shadow-orange-500/25 cursor-pointer">
                Müteahhit Başvurusu Yap (Plus)
              </button>
            </SignUpButton>
          </div>
        </div>
      </main>

      {/* Alt Bilgi */}
      <footer className="border-t border-slate-800 text-center py-6 text-sm text-slate-500">
        © 2026 Kentsel Dönüşüm Platformu. Tüm Hakları Saklıdır.
      </footer>
    </div>
  );
}