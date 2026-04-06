"use client";
import { useProtectedPage, useWelcomeMessage } from "@/hooks/uiHooks";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface EarningsData {
  date: string;
  ingresos: number;
  gastos: number;
}

const weekData: EarningsData[] = [
  { date: "Lun", ingresos: 20000, gastos: 4000 },
  { date: "Mar", ingresos: 25000, gastos: 3500 },
  { date: "Mié", ingresos: 15000, gastos: 5000 },
  { date: "Jue", ingresos: 40000, gastos: 6000 },
  { date: "Vie", ingresos: 20000, gastos: 3000 },
  { date: "Sáb", ingresos: 32000, gastos: 4500 },
  { date: "Dom", ingresos: 18000, gastos: 2000 },
];

const monthData: EarningsData[] = [
  { date: "Sem 1", ingresos: 95000, gastos: 22000 },
  { date: "Sem 2", ingresos: 110000, gastos: 18000 },
  { date: "Sem 3", ingresos: 88000, gastos: 25000 },
  { date: "Sem 4", ingresos: 120000, gastos: 20000 },
];

const recentHistory = [
  { label: "Pago en efectivo", sub: "Hoy · 14:30", amount: "+$1.200", type: "income", icon: "💵" },
  { label: "Combustible", sub: "Hoy · 10:00", amount: "-$3.200", type: "expense", icon: "⛽" },
  { label: "Pago en app", sub: "Ayer · 19:15", amount: "+$850", type: "income", icon: "📱" },
  { label: "Monotributo", sub: "Ayer · 09:00", amount: "-$4.500", type: "expense", icon: "🧾" },
];

type Period = "week" | "month";

const Dashboard = () => {
  useProtectedPage();
  const { firstName } = useWelcomeMessage();
  const [period, setPeriod] = useState<Period>("week");

  const data = period === "week" ? weekData : monthData;

  const totalIngresos = data.reduce((acc, d) => acc + d.ingresos, 0);
  const totalGastos = data.reduce((acc, d) => acc + d.gastos, 0);
  const neto = totalIngresos - totalGastos;
  const totalHours = data.length * 8;
  const promedioPorHora = (totalIngresos / totalHours).toFixed(0);

  const today = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const todayFormatted = today.charAt(0).toUpperCase() + today.slice(1);

  const statCards = [
    {
      label: period === "week" ? "Ingresos de la semana" : "Ingresos del mes",
      value: `$${totalIngresos.toLocaleString()}`,
      icon: "💰",
      iconBg: "bg-emerald-100",
      valueColor: "text-emerald-600",
    },
    {
      label: period === "week" ? "Gastos de la semana" : "Gastos del mes",
      value: `$${totalGastos.toLocaleString()}`,
      icon: "📉",
      iconBg: "bg-red-100",
      valueColor: "text-red-500",
    },
    {
      label: "Promedio por hora",
      value: `$${promedioPorHora}`,
      icon: "⏱️",
      iconBg: "bg-blue-100",
      valueColor: "text-blue-600",
    },
    {
      label: "Balance neto",
      value: `$${neto.toLocaleString()}`,
      icon: "📊",
      iconBg: neto >= 0 ? "bg-emerald-100" : "bg-red-100",
      valueColor: neto >= 0 ? "text-emerald-600" : "text-red-500",
    },
  ];

  return (
    <div className="relative w-full h-[90vh]">
      <div className="flex h-full text-slate-800 w-full">
        <div className="flex-1 p-6 space-y-5 overflow-y-auto">

          {/* Greeting */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-black text-slate-800">
                {firstName ? `Hola, ${firstName}` : "Bienvenido"}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">{todayFormatted}</p>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card flex items-center gap-3"
              >
                <div className={`${card.iconBg} rounded-xl p-2.5 text-lg flex-shrink-0`}>
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-tight">
                    {card.label}
                  </p>
                  <p className={`text-lg font-black mt-0.5 ${card.valueColor} truncate`}>
                    {card.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-card">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Rendimiento</h3>
                <p className="text-xs text-slate-400 mt-0.5">Ingresos y gastos</p>
              </div>
              <div className="flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                <button
                  onClick={() => setPeriod("week")}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    period === "week"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Semana
                </button>
                <button
                  onClick={() => setPeriod("month")}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    period === "month"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Mes
                </button>
              </div>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barSize={18} barGap={4} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "#f8fafc" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 4px 12px rgb(0 0 0 / 0.08)",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="ingresos" name="Ingresos" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="gastos" name="Gastos" fill="#E63946" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent History */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-card">
            <h3 className="text-sm font-bold text-slate-800 mb-4">Historial reciente</h3>
            <ul className="space-y-1">
              {recentHistory.map((item) => (
                <li
                  key={item.label + item.sub}
                  className="flex justify-between items-center p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`rounded-xl p-2 text-base ${
                        item.type === "income" ? "bg-emerald-100" : "bg-red-100"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      item.type === "income" ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {item.amount}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export { Dashboard };
