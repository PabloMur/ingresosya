"use client";
import { useHideComponent } from "@/hooks/uiHooks";
import Link from "next/link";
import WeatherComp from "./WeatherComp";
import { TasksAuxSidebar } from "./TasksAuxSidebar";

// Mock data — reemplazar cuando haya datos reales
const todaySummary = {
  income: 12500,
  expenses: 3200,
};

const AuxSidebar = () => {
  const active = !useHideComponent(["/", "/login", "/welcome"]);

  return (
    active && (
      <div className="hidden md:block bg-slate-50 w-[280px] min-w-[280px] border-l border-slate-200 text-slate-800 h-[90vh] sticky top-0">
        <aside className="p-4 overflow-y-auto h-full flex flex-col gap-4">

          {/* Acciones rápidas */}
          <div className="flex flex-col gap-2">
            <Link
              href="/income"
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 transition-colors rounded-2xl p-3 font-semibold text-white w-full text-center block text-sm shadow-card"
            >
              + Ingresar balance
            </Link>
            <Link
              href="/cost-entry"
              className="border border-slate-200 hover:border-slate-300 hover:bg-white transition-colors rounded-2xl p-3 font-semibold text-slate-600 w-full text-center block text-sm"
            >
              + Registrar gasto
            </Link>
          </div>

          {/* Resumen del día */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Resumen de hoy
            </p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Ingresos</span>
                <span className="text-sm font-bold text-emerald-600">
                  +${todaySummary.income.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Gastos</span>
                <span className="text-sm font-bold text-red-500">
                  -${todaySummary.expenses.toLocaleString()}
                </span>
              </div>
              <div className="border-t border-slate-100 pt-2 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600">Neto</span>
                <span className="text-sm font-black text-slate-800">
                  ${(todaySummary.income - todaySummary.expenses).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <WeatherComp />

          <TasksAuxSidebar />

        </aside>
      </div>
    )
  );
};

export { AuxSidebar };
