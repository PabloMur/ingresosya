"use client";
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
} from "@/lib/workSessions";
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

const ReportsPage = () => {
  const sessions = useRecoilValue(workSessionsAtom);
  const summary = getProductSummary(sessions);
  const orderedSessions = useMemo(
    () => [...sessions].sort((a, b) => a.date.localeCompare(b.date)),
    [sessions]
  );
  const bestSession = useMemo(
    () => [...sessions].sort((a, b) => getNetIncome(b) - getNetIncome(a))[0],
    [sessions]
  );

  const chartData = orderedSessions.map((session) => ({
    date: getSessionLabel(session.date),
    neto: getNetIncome(session),
    gastos: getExpenseTotal(session.expenses),
    hora: Math.round(getHourlyNet(session)),
  }));

  const summaryCards = [
    { label: "Total bruto", value: formatMoney(summary.gross), color: "text-blue-600" },
    { label: "Total gastos", value: formatMoney(summary.expenses), color: "text-[#F0701C]" },
    { label: "Ganancia neta", value: formatMoney(summary.net), color: "text-emerald-600" },
    { label: "Promedio por hora", value: formatMoney(summary.hourlyNet), color: "text-[#2A2520]" },
    { label: "Horas trabajadas", value: `${summary.hours.toFixed(1)} hs`, color: "text-violet-600" },
    { label: "Kilometros", value: `${summary.kilometers} km`, color: "text-amber-600" },
  ];

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-[#FBF7F2] overflow-y-auto w-full">
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 rounded-xl p-2.5 text-xl">📊</div>
        <div>
          <h2 className="text-[#2A2520] font-bold text-lg">Reportes</h2>
          <p className="text-[#8C7B6E] text-xs">Lectura real de las jornadas cargadas en el mock</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {summaryCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl p-4 border border-[#F1E9DF] shadow-card">
            <p className="text-[10px] font-bold text-[#8C7B6E] uppercase tracking-wider">
              {card.label}
            </p>
            <p className={`text-xl font-black mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {bestSession && (
        <div className="bg-[#2A2520] text-white rounded-2xl p-5 shadow-card-md">
          <p className="text-[10px] text-[#A89585] font-bold uppercase tracking-widest">
            Insight de producto
          </p>
          <p className="text-lg font-black mt-2">
            Tu mejor jornada fue {getSessionLabel(bestSession.date)} con {formatMoney(getNetIncome(bestSession))} netos.
          </p>
          <p className="text-sm text-[#A89585] mt-1">
            Ese dia trabajaste {getSessionHours(bestSession).toFixed(1)} hs y rendiste {formatMoney(getHourlyNet(bestSession))} por hora.
          </p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-bold text-[#2A2520]">Neto vs gastos</h3>
            <p className="text-xs text-[#8C7B6E] mt-0.5">Cada barra sale de las jornadas compartidas</p>
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={24} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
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
              <Bar dataKey="neto" name="Neto" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="gastos" name="Gastos" fill="#F0701C" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-5">
        <h3 className="text-sm font-bold text-[#2A2520] mb-4">Detalle por jornada</h3>
        <ul className="space-y-1">
          {[...sessions].sort((a, b) => b.date.localeCompare(a.date)).map((session) => (
            <li key={session.id} className="grid grid-cols-2 md:grid-cols-5 gap-3 items-center px-3 py-3 rounded-xl hover:bg-[#FBF7F2] transition-colors">
              <span className="text-sm font-bold text-[#2A2520]">{getSessionLabel(session.date)}</span>
              <span className="text-sm text-[#8C7B6E]">{session.platform}</span>
              <span className="text-sm text-[#8C7B6E]">Bruto {formatMoney(getGrossIncome(session))}</span>
              <span className="text-sm text-[#F0701C]">Gastos {formatMoney(getExpenseTotal(session.expenses))}</span>
              <span className="text-sm font-black text-emerald-600 md:text-right">{formatMoney(getNetIncome(session))}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ReportsPage;
