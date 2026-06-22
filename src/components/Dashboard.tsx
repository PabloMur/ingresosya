"use client";
import { useProtectedPage, useWelcomeMessage } from "@/hooks/uiHooks";
import { workSessionsAtom } from "@/lib/Atoms";
import {
  formatMoney,
  getExpenseTotal,
  getGrossIncome,
  getHourlyNet,
  getNetIncome,
  getProductSummary,
  getSessionHours,
  getSessionLabel,
  sortSessionsDesc,
} from "@/lib/workSessions";
import Link from "next/link";
import { useMemo } from "react";
import { useRecoilValue } from "recoil";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Dashboard = () => {
  useProtectedPage();
  const { firstName } = useWelcomeMessage();
  const sessions = useRecoilValue(workSessionsAtom);

  const orderedSessions = useMemo(() => sortSessionsDesc(sessions), [sessions]);
  const latestSession = orderedSessions[0];
  const summary = getProductSummary(sessions);
  const chartData = [...sessions]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((session) => ({
      date: getSessionLabel(session.date),
      bruto: getGrossIncome(session),
      gastos: getExpenseTotal(session.expenses),
      neto: getNetIncome(session),
    }));

  const today = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const statCards = [
    {
      label: "Neto semanal",
      value: formatMoney(summary.net),
      sub: `${summary.hours.toFixed(1)} hs trabajadas`,
      color: "text-[#2A2520]",
    },
    {
      label: "Promedio por hora",
      value: formatMoney(summary.hourlyNet),
      sub: "Despues de gastos",
      color: "text-emerald-600",
    },
    {
      label: "Gastos",
      value: formatMoney(summary.expenses),
      sub: `${summary.kilometers} km recorridos`,
      color: "text-[#F0701C]",
    },
    {
      label: "Jornadas cargadas",
      value: String(sessions.length),
      sub: "Mock conectado",
      color: "text-blue-600",
    },
  ];

  return (
    <div className="relative w-full h-[90vh]">
      <div className="flex h-full text-[#2A2520] w-full">
        <div className="flex-1 p-6 space-y-5 overflow-y-auto bg-[#FBF7F2]">
          <section className="bg-[#F0701C] text-white rounded-2xl p-5 md:p-6 shadow-card-md">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div>
                <p className="text-xs text-orange-100 font-semibold uppercase tracking-widest">
                  {today.charAt(0).toUpperCase() + today.slice(1)}
                </p>
                <h1 className="text-2xl md:text-3xl font-black mt-2">
                  {firstName ? `${firstName}, tu semana va en ${formatMoney(summary.net)}` : "Tu semana rentable"}
                </h1>
                <p className="text-sm text-orange-100 mt-2 max-w-2xl">
                  La app ahora gira alrededor de jornadas: cargás ingresos y gastos,
                  y el sistema te devuelve neto, horas y rendimiento.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/income"
                  className="bg-white text-[#F0701C] hover:bg-orange-50 rounded-xl px-4 py-3 text-sm font-bold text-center transition-colors"
                >
                  Cargar jornada
                </Link>
                <Link
                  href="/cost-entry"
                  className="bg-white/15 hover:bg-white/25 text-white rounded-xl px-4 py-3 text-sm font-bold text-center transition-colors"
                >
                  Agregar gasto
                </Link>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {statCards.map((card) => (
              <div key={card.label} className="bg-white rounded-2xl p-4 border border-[#F1E9DF] shadow-card">
                <p className="text-[10px] text-[#8C7B6E] font-bold uppercase tracking-wider">
                  {card.label}
                </p>
                <p className={`text-xl font-black mt-1 ${card.color}`}>{card.value}</p>
                <p className="text-xs text-[#8C7B6E] mt-1">{card.sub}</p>
              </div>
            ))}
          </section>

          {latestSession && (
            <section className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-5">
              <div className="bg-white p-5 rounded-2xl border border-[#F1E9DF] shadow-card">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-sm font-bold text-[#2A2520]">Rentabilidad por jornada</h3>
                    <p className="text-xs text-[#8C7B6E] mt-0.5">Bruto, gastos y neto conectados</p>
                  </div>
                  <Link href="/reports" className="text-xs font-bold text-[#F0701C] hover:text-[#D55F0F]">
                    Ver reportes
                  </Link>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} barSize={18} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1E9DF" vertical={false} />
                      <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8C7B6E" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#8C7B6E" }} axisLine={false} tickLine={false} />
                      <Tooltip
                        cursor={{ fill: "#FBF7F2" }}
                        formatter={(value: number) => formatMoney(value)}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #F1E9DF",
                          boxShadow: "0 4px 12px rgb(0 0 0 / 0.06)",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="bruto" name="Bruto" fill="#2563eb" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="gastos" name="Gastos" fill="#F0701C" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="neto" name="Neto" fill="#10b981" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#F1E9DF] shadow-card">
                <p className="text-[10px] text-[#8C7B6E] font-bold uppercase tracking-wider">
                  Ultima jornada
                </p>
                <div className="mt-3">
                  <h3 className="text-lg font-black text-[#2A2520]">
                    {getSessionLabel(latestSession.date)} · {latestSession.platform}
                  </h3>
                  <p className="text-xs text-[#8C7B6E] mt-1">
                    {latestSession.startTime} a {latestSession.endTime} · {getSessionHours(latestSession).toFixed(1)} hs
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="text-[10px] font-bold text-emerald-700 uppercase">Neto</p>
                    <p className="text-lg font-black text-emerald-700">{formatMoney(getNetIncome(latestSession))}</p>
                  </div>
                  <div className="rounded-xl bg-[#FFF5EE] p-3">
                    <p className="text-[10px] font-bold text-[#F0701C] uppercase">Por hora</p>
                    <p className="text-lg font-black text-[#F0701C]">{formatMoney(getHourlyNet(latestSession))}</p>
                  </div>
                </div>
                <p className="text-sm text-[#8C7B6E] mt-5 leading-relaxed">
                  {latestSession.note || "Sin nota cargada para esta jornada."}
                </p>
              </div>
            </section>
          )}

          <section className="bg-white p-5 rounded-2xl border border-[#F1E9DF] shadow-card">
            <h3 className="text-sm font-bold text-[#2A2520] mb-4">Historial conectado</h3>
            <ul className="space-y-1">
              {orderedSessions.slice(0, 5).map((session) => (
                <li key={session.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-[#FBF7F2] transition-colors">
                  <div>
                    <p className="text-sm font-bold text-[#2A2520]">
                      {getSessionLabel(session.date)} · {session.platform}
                    </p>
                    <p className="text-xs text-[#8C7B6E]">
                      {getSessionHours(session).toFixed(1)} hs · {session.kilometers} km · gastos {formatMoney(getExpenseTotal(session.expenses))}
                    </p>
                  </div>
                  <span className="text-sm font-black text-emerald-600">
                    {formatMoney(getNetIncome(session))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export { Dashboard };
