"use client";

import { useState } from "react";
import Link from "next/link";

export default function IlanDetayPage() {
  // Simüle edilmiş üyelik durumu (Şu an normal üye/ziyaretçi olarak test ediyoruz)
  const [isPlusUser, setIsPlusUser] = useState(false);

  // Örnek İlan Verisi
  const ilan = {
    id: "1",
    il: "İstanbul",
    ilce: "Kadıköy",
    mahalle: "Caferağa / Moda",
    fiyat: "Kat Karşılığı %50",
    ada: "1245",
    pafta: "F24-B",
    parsel: "18",
    metrekare: "450 m²",
    telefon: "0532 555 12 34",
    sahibi: "Ahmet Yilmaz (Mülk Sahibi)",
    aciklama:
      "Binamız 4 katlı olup kentsel dönüşüm için tüm kat malikleri ile anlaşılmıştır. İmar durum belgesi mevcuttur. Ciddi inşaat firmaları ile görüşülecektir.",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="text-orange-400 hover:text-orange-300 text-sm flex items-center gap-1 mb-6"
        >
          ← Ana Sayfaya Dön
        </Link>

        {/* Test Paneli: Müteahhit Görünümünü Dene */}
        <div className="mb-6 p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between text-xs text-slate-400">
          <span>🛠️ Test Modu (Görünümü Değiştir):</span>
          <button
            onClick={() => setIsPlusUser(!isPlusUser)}
            className="px-3 py-1.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-lg hover:bg-orange-500/30 transition cursor-pointer font-semibold"
          >
            {isPlusUser ? "Normal Ziyaretçi Görünümü" : "Plus Müteahhit Görünümü"}
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
          {/* Sadece İl, İlçe ve Mahalle Bilgisi (Herkes Görür) */}
          <div className="border-b border-slate-800 pb-6">
            <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider block mb-1">
              İlan Lokasyonu
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              📍 {ilan.il} / {ilan.ilce}
            </h1>
            <p className="text-slate-400 text-sm mt-1">{ilan.mahalle}</p>
          </div>

          {/* İLAN İÇERİĞİ & DETAYLARI (Sadece Plus Müteahhitler Görebilir) */}
          {isPlusUser ? (
            // PLUS MÜTEAHHİT DETAYLARI GÖRÜR
            <div className="space-y-6 animate-fadeIn">
              {/* İlan Açıklaması */}
              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  İlan Açıklaması
                </h3>
                <p className="text-slate-200 text-sm bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {ilan.aciklama}
                </p>
              </div>

              {/* Fiyat, Alan ve Mülk Bilgisi */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <div className="text-xs text-slate-500">Anlaşma Şekli</div>
                  <div className="text-sm font-semibold text-orange-400 mt-0.5">
                    {ilan.fiyat}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Arsa Alanı</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {ilan.metrekare}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Mülk Sahibi</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {ilan.sahibi}
                  </div>
                </div>
              </div>

              {/* Ada / Pafta / Parsel ve Telefon */}
              <div className="bg-emerald-500/10 p-5 rounded-xl border border-emerald-500/20">
                <h3 className="text-sm font-bold text-emerald-400 mb-3">
                  🏢 Tapu & İletişim Detayları
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Ada No</div>
                    <div className="text-base font-bold text-white">{ilan.ada}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Pafta No</div>
                    <div className="text-base font-bold text-white">{ilan.pafta}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Parsel No</div>
                    <div className="text-base font-bold text-white">{ilan.parsel}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">İletişim Tel</div>
                    <div className="text-base font-bold text-emerald-400">{ilan.telefon}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // NORMAL ZİYARETÇİ / ÜYE KİLİTLİ EKRAN
            <div className="bg-slate-950/80 rounded-2xl p-10 border border-slate-800 text-center flex flex-col items-center justify-center my-4">
              <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/30 rounded-full flex items-center justify-center text-3xl mb-4">
                🔒
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                İlan Detayları, Fiyat ve Tapu Bilgileri Kilitli
              </h3>
              <p className="text-slate-400 text-xs max-w-md mb-6 leading-relaxed">
                Bu ilanın açıklamasını, görsellerini, teklif şartlarını, Ada/Parsel bilgilerini ve mülk sahibi iletişim numarasını görebilmek için **Plus Müteahhit** üyesi olmanız gerekmektedir.
              </p>
              <button className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm rounded-xl transition shadow-lg shadow-orange-500/25 cursor-pointer">
                Müteahhitlik Belgesi Yükle & Plus Üye Ol
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}