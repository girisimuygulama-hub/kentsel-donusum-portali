"use client";

import { useState } from "react";
import Link from "next/link";

export default function IlanEklePage() {
  const [formData, setFormData] = useState({
    baslik: "",
    il: "",
    ilce: "",
    mahalle: "",
    ada: "",
    pafta: "",
    parsel: "",
    metrekare: "",
    aciklama: "",
    telefon: "",
  });

  const [durum, setDurum] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDurum("İlanınız başarıyla kaydedildi! Müteahhitler inceledikten sonra sizinle iletişime geçecektir.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-orange-400 hover:text-orange-300 text-sm flex items-center gap-1 mb-8">
          ← Ana Sayfaya Dön
        </Link>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl font-bold mb-2 text-white">🏚️ Kentsel Dönüşüm Mülk İlanı Ekle</h1>
          <p className="text-slate-400 text-sm mb-8">
            Dönüşüme girecek gayrimenkulünüzün tapu bilgilerini eksiksiz giriniz. Ada/Pafta/Parsel detayları sadece **Plus Müteahhitler** tarafından görülebilecektir.
          </p>

          {durum && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-sm font-medium">
              {durum}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">İlan Başlığı</label>
              <input
                type="text"
                required
                placeholder="Örn: Kadıköy'de Dönüşüme Uygun 4 Katlı Bina / Arsa"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                onChange={(e) => setFormData({ ...formData, baslik: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">İl</label>
                <input
                  type="text"
                  required
                  placeholder="İstanbul"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                  onChange={(e) => setFormData({ ...formData, il: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">İlçe</label>
                <input
                  type="text"
                  required
                  placeholder="Kadıköy"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                  onChange={(e) => setFormData({ ...formData, ilce: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Mahalle</label>
                <input
                  type="text"
                  required
                  placeholder="Moda"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                  onChange={(e) => setFormData({ ...formData, mahalle: e.target.value })}
                />
              </div>
            </div>

            {/* Tapu Bilgileri - Gizlenecek Kritik Kısım */}
            <div className="bg-slate-950/50 p-6 rounded-xl border border-orange-500/20 space-y-4">
              <h3 className="text-sm font-semibold text-orange-400 flex items-center gap-2">
                🔒 Tapu Detayları (Sadece Müteahhitlere Açık Olacaktır)
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Ada No</label>
                  <input
                    type="text"
                    required
                    placeholder="1234"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                    onChange={(e) => setFormData({ ...formData, ada: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Pafta No</label>
                  <input
                    type="text"
                    placeholder="F24-B"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                    onChange={(e) => setFormData({ ...formData, pafta: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Parsel No</label>
                  <input
                    type="text"
                    required
                    placeholder="12"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                    onChange={(e) => setFormData({ ...formData, parsel: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Arsa M²</label>
                  <input
                    type="number"
                    placeholder="450"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                    onChange={(e) => setFormData({ ...formData, metrekare: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">İletişim Telefon Numarası</label>
              <input
                type="tel"
                required
                placeholder="05xx xxx xx xx"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Mülk Açıklaması & Durumu</label>
              <textarea
                rows={4}
                placeholder="Mülkün mevcut kat sayısı, hisse durumu, mülkiyet bilgileri vb. detaylar yazabilirsiniz."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                onChange={(e) => setFormData({ ...formData, aciklama: e.target.value })}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              İlanı Ücretsiz Yayınla
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}