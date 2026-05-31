"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [ipk, setIpk] = useState<string>("");
  const [skorTes, setSkorTes] = useState<string>("");
  const [skorAkhir, setSkorAkhir] = useState<number>(0);
  const [predikat, setPredikat] = useState<string>("-");

  // ============================================================
  // FUNGSI UTAMA: Logika Fuzzy (Sugeno)
  // ============================================================
  const calculateFuzzy = () => {
    const ipkVal = parseFloat(ipk);
    const tes = parseFloat(skorTes);

    // Validasi input
    if (isNaN(ipkVal) || isNaN(tes)) return;

    // ----------------------------------------------------------
    // 1. FUZZYFIKASI — Menghitung derajat keanggotaan
    // ----------------------------------------------------------

    // Fungsi keanggotaan IPK (segitiga & trapesium, rentang 2.2 – 3.8)
    const ipkLow  = ipkVal <= 2.2 ? 1 : ipkVal >= 3.0 ? 0 : (3.0 - ipkVal) / (3.0 - 2.2);
    const ipkMed  = ipkVal <= 2.2 || ipkVal >= 3.8 ? 0 : ipkVal <= 3.0 ? (ipkVal - 2.2) / (3.0 - 2.2) : (3.8 - ipkVal) / (3.8 - 3.0);
    const ipkHigh = ipkVal <= 3.0 ? 0 : ipkVal >= 3.8 ? 1 : (ipkVal - 3.0) / (3.8 - 3.0);

    // Fungsi keanggotaan Skor Tes (segitiga & trapesium, rentang 800 – 1800)
    const tesLow  = tes <= 800 ? 1 : tes >= 1200 ? 0 : (1200 - tes) / (1200 - 800);
    const tesMed  = tes <= 800 || tes >= 1800 ? 0 : tes <= 1200 ? (tes - 800) / (1200 - 800) : (1800 - tes) / (1800 - 1200);
    const tesHigh = tes <= 1200 ? 0 : tes >= 1800 ? 1 : (tes - 1200) / (1800 - 1200);

    // ----------------------------------------------------------
    // 2. EVALUASI RULE — Operator MIN (AND) + Skor Base
    // ----------------------------------------------------------
    const rules = [
      { alpha: Math.min(ipkHigh, tesHigh), score: 100 }, // S
      { alpha: Math.min(ipkHigh, tesMed),  score: 90  }, // A
      { alpha: Math.min(ipkHigh, tesLow),  score: 80  }, // B
      { alpha: Math.min(ipkMed,  tesHigh), score: 90  }, // A
      { alpha: Math.min(ipkMed,  tesMed),  score: 80  }, // B
      { alpha: Math.min(ipkMed,  tesLow),  score: 70  }, // C
      { alpha: Math.min(ipkLow,  tesHigh), score: 80  }, // B
      { alpha: Math.min(ipkLow,  tesMed),  score: 70  }, // C
      { alpha: Math.min(ipkLow,  tesLow),  score: 60  }, // D
    ];

    // ----------------------------------------------------------
    // 3. DEFUZZYFIKASI — Metode Sugeno (rata-rata terbobot)
    // ----------------------------------------------------------
    let totalWeighted = 0;
    let totalAlpha = 0;
    for (const rule of rules) {
      totalWeighted += rule.alpha * rule.score;
      totalAlpha += rule.alpha;
    }

    const finalScore = totalAlpha === 0 ? 0 : totalWeighted / totalAlpha;

    // ----------------------------------------------------------
    // 4. TENTUKAN PREDIKAT
    // ----------------------------------------------------------
    let grade: string;
    if (finalScore >= 90)      grade = "S (Sangat Baik)";
    else if (finalScore >= 85) grade = "A (Baik)";
    else if (finalScore >= 75) grade = "B (Lumayan)";
    else if (finalScore >= 65) grade = "C (Kurang)";
    else                       grade = "D (Gagal)";

    // Set ke state
    setSkorAkhir(parseFloat(finalScore.toFixed(2)));
    setPredikat(grade);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    calculateFuzzy();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 flex flex-col">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-emerald-200/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-indigo-200/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 animate-fade-in-up">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          {/* Top badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-emerald-100 text-emerald-700 border border-emerald-200/60 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Metode Logika Fuzzy
            </span>
          </div>

          {/* Title */}
          <h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-slate-800 via-blue-700 to-emerald-600 bg-clip-text text-transparent">
              Sistem Cerdas Evaluasi Beasiswa
            </span>
          </h1>
          <p className="text-center text-lg sm:text-xl text-blue-600/80 font-medium mt-2">
            Logika Fuzzy
          </p>

          {/* Developer credit */}
          <p className="text-center text-sm text-slate-500 mt-4 font-medium">
            Dikembangkan oleh:{" "}
            <span className="text-slate-700 font-semibold">Nopal,Riska,Ningsi &amp; Alwan</span>
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center mt-6 gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-slate-300" />
            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-slate-300" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* ==================== CARD FORM INPUT ==================== */}
            <div className="animate-fade-in-up-delay-1">
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg shadow-slate-200/50 border border-white/60 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-100/40">
                {/* Card header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Form Input Data</h2>
                      <p className="text-blue-100 text-xs">Masukkan data mahasiswa</p>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* IPK Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor="ipk"
                      className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-100 text-blue-600 text-xs font-bold">
                        1
                      </span>
                      Nilai IPK
                    </label>
                    <div className="relative group">
                      <input
                        id="ipk"
                        type="number"
                        step={0.01}
                        min={0}
                        max={4}
                        placeholder="Contoh: 3.75"
                        value={ipk}
                        onChange={(e) => setIpk(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 hover:border-slate-300"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none">
                        0.0 – 4.0
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 pl-1">
                      Indeks Prestasi Kumulatif mahasiswa (skala 4.0)
                    </p>
                  </div>

                  {/* Skor Tes Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor="skorTes"
                      className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-md bg-emerald-100 text-emerald-600 text-xs font-bold">
                        2
                      </span>
                      Skor Tes
                    </label>
                    <div className="relative group">
                      <input
                        id="skorTes"
                        type="number"
                        min={0}
                        max={2000}
                        placeholder="Contoh: 1500"
                        value={skorTes}
                        onChange={(e) => setSkorTes(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 hover:border-slate-300"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none">
                        0 – 2000
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 pl-1">
                      Skor tes seleksi beasiswa
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-dashed border-slate-200" />

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full relative group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Analisis Kelayakan
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-700 to-emerald-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 -z-10" />
                  </button>
                </form>
              </div>
            </div>

            {/* ==================== CARD RESULT ==================== */}
            <div className="animate-fade-in-up-delay-2">
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg shadow-slate-200/50 border border-white/60 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/40">
                {/* Card header */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Hasil Analisis</h2>
                      <p className="text-emerald-100 text-xs">Output prediksi kelayakan</p>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 space-y-6">
                  {/* Skor Akhir */}
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-xl p-5 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-100">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Skor Akhir
                          </p>
                          <p className="text-3xl font-extrabold text-slate-800 mt-0.5">
                            {skorAkhir}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-200/70 text-slate-600">
                          Menunggu input
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Predikat */}
                  <div className="bg-gradient-to-br from-slate-50 to-emerald-50/50 rounded-xl p-5 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100">
                          <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Predikat
                          </p>
                          <p className="text-3xl font-extrabold text-slate-800 mt-0.5">
                            {predikat}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-200/70 text-slate-600">
                          Belum dianalisis
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Info note */}
                  <div className="flex items-start gap-3 bg-amber-50/80 rounded-xl p-4 border border-amber-200/50">
                    <svg className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-amber-700">Petunjuk</p>
                      <p className="text-xs text-amber-600 mt-0.5">
                        Masukkan nilai IPK dan Skor Tes pada form di samping, lalu klik
                        &quot;Analisis Kelayakan&quot; untuk melihat hasil prediksi.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer info cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up-delay-3">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-sm flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-100">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">IPK Mahasiswa</p>
                <p className="text-xs text-slate-500">Skala 0.0 – 4.0</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-sm flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-100">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">Skor Tes Seleksi</p>
                <p className="text-xs text-slate-500">Rentang 0 – 2000</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-sm flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-100">
                <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">Metode Fuzzy</p>
                <p className="text-xs text-slate-500">Inferensi Mamdani</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/60 bg-white/40 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-xs text-slate-400">
            © 2026 Sistem Cerdas Evaluasi Beasiswa — Logika Fuzzy · Kelompok 4
          </p>
        </div>
      </footer>
    </div>
  );
}
