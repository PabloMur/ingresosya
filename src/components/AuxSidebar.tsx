"use client";
import { useHideComponent } from "@/hooks/uiHooks";
import Link from "next/link";
import WeatherComp from "./WeatherComp";
import { TasksAuxSidebar } from "./TasksAuxSidebar";
import { useRecoilValue } from "recoil";
import { workSessionsAtom } from "@/lib/Atoms";
import {
  formatMoney,
  getExpenseTotal,
  getGrossIncome,
  getNetIncome,
  getProductSummary,
  sortSessionsDesc,
} from "@/lib/workSessions";

const AuxSidebar = () => {
  const active = !useHideComponent(["/", "/login", "/welcome"]);
  const sessions = useRecoilValue(workSessionsAtom);
  const summary = getProductSummary(sessions);
  const latestSession = sortSessionsDesc(sessions)[0];

  return (
    active && (
      <div className="hidden md:block bg-[#FBF7F2] w-[280px] min-w-[280px] border-l border-[#F1E9DF] text-[#2A2520] h-[90vh] sticky top-0">
        <aside className="p-4 overflow-y-auto h-full flex flex-col gap-4">

          {/* Acciones rápidas */}
          <div className="flex flex-col gap-2">
            <Link
              href="/income"
              className="bg-[#F0701C] hover:bg-[#D55F0F] active:bg-[#B84D08] transition-colors rounded-2xl p-3 font-semibold text-white w-full text-center block text-sm shadow-card"
            >
              + Cargar jornada
            </Link>
            <Link
              href="/cost-entry"
              className="border border-[#F1E9DF] hover:border-[#D4C4B5] hover:bg-white transition-colors rounded-2xl p-3 font-semibold text-[#8C7B6E] w-full text-center block text-sm"
            >
              + Agregar gasto
            </Link>
          </div>

          {/* Resumen conectado */}
          <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4">
            <p className="text-[10px] font-bold text-[#8C7B6E] uppercase tracking-widest mb-3">
              Resumen semanal
            </p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#8C7B6E]">Bruto</span>
                <span className="text-sm font-bold text-emerald-600">
                  {formatMoney(summary.gross)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#8C7B6E]">Gastos</span>
                <span className="text-sm font-bold text-[#F0701C]">
                  {formatMoney(summary.expenses)}
                </span>
              </div>
              <div className="border-t border-[#F1E9DF] pt-2 flex justify-between items-center">
                <span className="text-xs font-bold text-[#2A2520]">Neto</span>
                <span className="text-sm font-black text-[#2A2520]">
                  {formatMoney(summary.net)}
                </span>
              </div>
            </div>
          </div>

          {latestSession && (
            <div className="bg-[#2A2520] rounded-2xl shadow-card p-4 text-white">
              <p className="text-[10px] font-bold text-[#A89585] uppercase tracking-widest mb-3">
                Ultima jornada
              </p>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#A89585]">Bruto</span>
                <span className="font-bold">{formatMoney(getGrossIncome(latestSession))}</span>
              </div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#A89585]">Gastos</span>
                <span className="font-bold">{formatMoney(getExpenseTotal(latestSession.expenses))}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-2">
                <span className="text-white/70 font-bold">Neto</span>
                <span className="font-black text-emerald-300">{formatMoney(getNetIncome(latestSession))}</span>
              </div>
            </div>
          )}

          <WeatherComp />

          <TasksAuxSidebar />

        </aside>
      </div>
    )
  );
};

export { AuxSidebar };
