"use client";
import { motion } from "framer-motion";
import { useStartBtnHook } from "@/hooks/uiHooks";

const bars = [45, 70, 50, 85, 60, 95, 65];
const avatars = [
  { initials: "MG", color: "#E63946" },
  { initials: "LA", color: "#2A9D8F" },
  { initials: "RP", color: "#E9C46A" },
  { initials: "KS", color: "#F4A261" },
];

const PhoneMockup = () => (
  <div className="relative w-[240px] md:w-[260px]">
    {/* Glow */}
    <div className="absolute inset-[-20px] bg-red-600/15 blur-3xl rounded-full pointer-events-none" />

    {/* Phone frame */}
    <div className="relative bg-slate-800 rounded-[40px] p-2.5 shadow-2xl border border-slate-700/60 ring-1 ring-white/5">
      {/* Screen */}
      <div className="bg-[#0D1117] rounded-[32px] overflow-hidden">
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-3 pb-1">
          <span className="text-white text-[10px] font-semibold">9:41</span>
          <div className="flex gap-0.5 items-end">
            {[3, 4, 5, 5].map((h, i) => (
              <div key={i} className="w-1 bg-white rounded-sm" style={{ height: h * 2 }} />
            ))}
          </div>
        </div>

        {/* App header */}
        <div className="px-4 pb-3 pt-1">
          <p className="text-slate-500 text-[9px] font-medium">Lun, 31 de marzo</p>
          <p className="text-white font-bold text-sm">Dashboard</p>
        </div>

        {/* Balance card */}
        <div className="mx-3 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-4 mb-3">
          <p className="text-emerald-100/80 text-[9px] font-bold uppercase tracking-widest">
            Balance del día
          </p>
          <p className="text-white text-2xl font-black mt-1 tracking-tight">$12.850</p>
          <div className="flex items-center gap-1 mt-1.5">
            <span className="text-emerald-200 text-[9px] font-medium">↑ +18% vs semana pasada</span>
          </div>
        </div>

        {/* Income + Expenses row */}
        <div className="mx-3 grid grid-cols-2 gap-2 mb-3">
          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/40">
            <p className="text-slate-500 text-[9px] font-semibold mb-1">💰 Ingresos</p>
            <p className="text-emerald-400 font-black text-base">$15.200</p>
          </div>
          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/40">
            <p className="text-slate-500 text-[9px] font-semibold mb-1">⛽ Gastos</p>
            <p className="text-red-400 font-black text-base">$2.350</p>
          </div>
        </div>

        {/* Chart */}
        <div className="mx-3 bg-slate-800/60 rounded-xl p-3 mb-3 border border-slate-700/40">
          <p className="text-slate-500 text-[9px] font-semibold mb-2">Esta semana</p>
          <div className="flex items-end gap-1 h-9">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-sm transition-all ${
                  i === 5 ? "bg-red-500" : "bg-slate-600"
                }`}
                style={{ height: `${h}%` }}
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
      className="absolute -left-14 top-14 bg-white rounded-2xl px-3 py-2 shadow-xl border border-slate-100"
    >
      <p className="text-[9px] text-slate-400 font-medium">Hoy</p>
      <p className="text-sm font-black text-emerald-600 leading-tight">+$4.200</p>
    </motion.div>

    {/* Floating card — bottom right */}
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.0, duration: 0.4 }}
      className="absolute -right-12 bottom-24 bg-white rounded-2xl px-3 py-2 shadow-xl border border-slate-100"
    >
      <p className="text-[9px] text-slate-400 font-medium">Semana</p>
      <p className="text-sm font-black text-slate-800 leading-tight">$28.400</p>
    </motion.div>
  </div>
);

export default function WelcomePage() {
  const start = useStartBtnHook();

  return (
    <div className="min-h-screen w-full bg-[#070B14] flex flex-col overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-red-700/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-80px] w-[400px] h-[400px] bg-slate-600/10 rounded-full blur-[120px] pointer-events-none" />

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
              className="flex items-center gap-2 bg-red-950/50 border border-red-900/40 px-3.5 py-1.5 rounded-full"
            >
              <span className="text-sm">🏍️</span>
              <span className="text-red-400 text-xs font-semibold tracking-wide">
                Hecho para riders
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              className="text-[2.6rem] md:text-6xl font-black text-white leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            >
              Controlá tus
              <br />
              <span className="text-red-500">ingresos</span>
              <br />
              como rider
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-slate-400 text-base md:text-lg leading-relaxed max-w-sm"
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
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-7 py-3.5 rounded-2xl text-sm shadow-lg shadow-red-900/30 hover:shadow-red-700/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Comenzar gratis →
              </button>
              <button className="border border-white/10 hover:border-white/25 text-white/60 hover:text-white font-semibold px-7 py-3.5 rounded-2xl text-sm transition-all duration-200">
                Ver cómo funciona
              </button>
            </motion.div>

            {/* Microcopy */}
            <motion.p
              className="text-slate-600 text-xs -mt-2 flex items-center gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <svg className="w-3 h-3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Sin tarjeta de crédito
            </motion.p>

            {/* Trust bar */}
            <motion.div
              className="flex items-center gap-3 pt-6 border-t border-white/5 w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <div className="flex -space-x-2">
                {avatars.map((a, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-[2.5px] border-[#070B14] flex items-center justify-center text-[9px] font-black text-white flex-shrink-0"
                    style={{ backgroundColor: a.color }}
                  >
                    {a.initials}
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-sm">
                <span className="text-white font-semibold">+100 repartidores</span> ya lo usan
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
