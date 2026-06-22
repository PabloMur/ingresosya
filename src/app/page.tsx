"use client";
import { motion } from "framer-motion";
import { useStartBtnHook } from "@/hooks/uiHooks";

const bars = [45, 70, 50, 85, 60, 95, 65];
const avatars = [
  { initials: "MG", color: "#F0701C" },
  { initials: "LA", color: "#2A9D8F" },
  { initials: "RP", color: "#E9C46A" },
  { initials: "KS", color: "#F4A261" },
];

const PhoneMockup = () => (
  <div className="relative w-[240px] md:w-[260px]">
    {/* Glow */}
    <div className="absolute inset-[-20px] bg-[#F0701C]/15 blur-3xl rounded-full pointer-events-none" />

    {/* Phone frame */}
    <div className="relative bg-[#2A2520] rounded-[40px] p-2.5 shadow-2xl border border-[#3D2F26]/60 ring-1 ring-white/5">
      {/* Screen */}
      <div className="bg-[#FBF7F2] rounded-[32px] overflow-hidden">
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-3 pb-1">
          <span className="text-[#2A2520] text-[10px] font-semibold">9:41</span>
          <div className="flex gap-0.5 items-end">
            {[3, 4, 5, 5].map((h, i) => (
              <div key={i} className="w-1 bg-[#2A2520] rounded-sm" style={{ height: h * 2 }} />
            ))}
          </div>
        </div>

        {/* App header */}
        <div className="px-4 pb-3 pt-1">
          <p className="text-[#8C7B6E] text-[9px] font-medium">Lun, 31 de marzo</p>
          <p className="text-[#2A2520] font-bold text-sm">Dashboard</p>
        </div>

        {/* Balance card */}
        <div className="mx-3 bg-[#F0701C] rounded-2xl p-4 mb-3">
          <p className="text-orange-100/80 text-[9px] font-bold uppercase tracking-widest">
            Balance del día
          </p>
          <p className="text-white text-2xl font-black mt-1 tracking-tight">$12.850</p>
          <div className="flex items-center gap-1 mt-1.5">
            <span className="text-orange-100 text-[9px] font-medium">↑ +18% vs semana pasada</span>
          </div>
        </div>

        {/* Income + Expenses row */}
        <div className="mx-3 grid grid-cols-2 gap-2 mb-3">
          <div className="bg-white rounded-xl p-3 border border-[#F1E9DF]">
            <p className="text-[#8C7B6E] text-[9px] font-semibold mb-1">💰 Ingresos</p>
            <p className="text-emerald-600 font-black text-base">$15.200</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#F1E9DF]">
            <p className="text-[#8C7B6E] text-[9px] font-semibold mb-1">⛽ Gastos</p>
            <p className="text-[#F0701C] font-black text-base">$2.350</p>
          </div>
        </div>

        {/* Chart */}
        <div className="mx-3 bg-white rounded-xl p-3 mb-3 border border-[#F1E9DF]">
          <p className="text-[#8C7B6E] text-[9px] font-semibold mb-2">Esta semana</p>
          <div className="flex items-end gap-1 h-9">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm transition-all"
                style={{ height: `${h}%`, backgroundColor: i === 5 ? "#F0701C" : "#F1E9DF" }}
              />
            ))}
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="h-3" />
      </div>
    </div>

    {/* Floating card — top left */}
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      className="absolute -left-14 top-14 bg-white rounded-2xl px-3 py-2 shadow-xl border border-[#F1E9DF]"
    >
      <p className="text-[9px] text-[#8C7B6E] font-medium">Hoy</p>
      <p className="text-sm font-black text-emerald-600 leading-tight">+$4.200</p>
    </motion.div>

    {/* Floating card — bottom right */}
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.0, duration: 0.4 }}
      className="absolute -right-12 bottom-24 bg-white rounded-2xl px-3 py-2 shadow-xl border border-[#F1E9DF]"
    >
      <p className="text-[9px] text-[#8C7B6E] font-medium">Semana</p>
      <p className="text-sm font-black text-[#2A2520] leading-tight">$28.400</p>
    </motion.div>
  </div>
);

export default function WelcomePage() {
  const start = useStartBtnHook();

  return (
    <div className="min-h-screen w-full bg-[#FBF7F2] flex flex-col overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#F0701C]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-80px] w-[400px] h-[400px] bg-[#F1E9DF] rounded-full blur-[120px] pointer-events-none" />

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-8 md:px-20 py-16">
        <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-14 md:gap-20">

          {/* ── LEFT ── */}
          <div className="flex-1 flex flex-col items-start gap-6">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 bg-[#F0701C]/10 border border-[#F0701C]/20 px-3.5 py-1.5 rounded-full"
            >
              <span className="text-sm">🏍️</span>
              <span className="text-[#F0701C] text-xs font-semibold tracking-wide">
                Hecho para riders
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              className="text-[2.6rem] md:text-6xl font-black text-[#2A2520] leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            >
              Controlá tus
              <br />
              <span className="text-[#F0701C]">ingresos</span>
              <br />
              como rider
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-[#8C7B6E] text-base md:text-lg leading-relaxed max-w-sm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              Registrá ganancias, gastos y mejorá
              <br className="hidden md:block" /> tu rentabilidad diaria.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
            >
              <button
                onClick={start}
                className="bg-[#F0701C] hover:bg-[#D55F0F] text-white font-bold px-7 py-3.5 rounded-2xl text-sm shadow-lg shadow-[#F0701C]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Comenzar gratis →
              </button>
              <button className="border border-[#F1E9DF] hover:border-[#D4C4B5] text-[#8C7B6E] hover:text-[#2A2520] font-semibold px-7 py-3.5 rounded-2xl text-sm transition-all duration-200 bg-white">
                Ver cómo funciona
              </button>
            </motion.div>

            {/* Microcopy */}
            <motion.p
              className="text-[#8C7B6E] text-xs -mt-2 flex items-center gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <svg className="w-3 h-3 text-[#8C7B6E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Sin tarjeta de crédito
            </motion.p>

            {/* Trust bar */}
            <motion.div
              className="flex items-center gap-3 pt-6 border-t border-[#F1E9DF] w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <div className="flex -space-x-2">
                {avatars.map((a, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-[2.5px] border-[#FBF7F2] flex items-center justify-center text-[9px] font-black text-white flex-shrink-0"
                    style={{ backgroundColor: a.color }}
                  >
                    {a.initials}
                  </div>
                ))}
              </div>
              <p className="text-[#8C7B6E] text-sm">
                <span className="text-[#2A2520] font-semibold">+100 repartidores</span> ya lo usan
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: Phone mockup ── */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <PhoneMockup />
          </motion.div>

        </div>
      </main>
    </div>
  );
}
