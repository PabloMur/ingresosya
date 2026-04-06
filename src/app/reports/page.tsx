"use client";
import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EarningsData {
  date: string;
  earnings: number;
}

const mockData: EarningsData[] = [
  { date: "01/07", earnings: 20000 },
  { date: "02/07", earnings: 25000 },
  { date: "03/07", earnings: 15000 },
  { date: "04/07", earnings: 40000 },
  { date: "05/07", earnings: 20000 },
];

const calculateMonthlyAverage = (data: EarningsData[]): string => {
  const total = data.reduce((acc, day) => acc + day.earnings, 0);
  return (total / data.length).toFixed(0);
};

const calculateHourlyAverage = (data: EarningsData[]): string => {
  const total = data.reduce((acc, day) => acc + day.earnings, 0);
  const totalHours = data.length * 8;
  return (total / totalHours).toFixed(0);
};

const calculateMonthlyFuelCost = (data: EarningsData[]): string => {
  return (data.length * 1000).toFixed(0);
};

const ResultsPage: React.FC = () => {
  const [data, setData] = useState<EarningsData[]>([]);

  useEffect(() => {
    setData(mockData);
  }, []);

  const totalEarnings = mockData.reduce((acc, day) => acc + day.earnings, 0);

  const summaryCards = [
    {
      label: "Total ingresos",
      value: `$${totalEarnings.toLocaleString()}`,
      icon: "💰",
      iconBg: "bg-emerald-100",
      valueColor: "text-emerald-600",
    },
    {
      label: "Total gastos",
      value: "$2.000",
      icon: "📉",
      iconBg: "bg-red-100",
      valueColor: "text-red-500",
    },
    {
      label: "Ganancia neta",
      value: "$3.000",
      icon: "📈",
      iconBg: "bg-blue-100",
      valueColor: "text-blue-600",
    },
    {
      label: "Promedio por hora",
      value: `$${calculateHourlyAverage(data)}`,
      icon: "⏱️",
      iconBg: "bg-violet-100",
      valueColor: "text-violet-600",
    },
    {
      label: "Promedio mensual",
      value: `$${calculateMonthlyAverage(data)}`,
      icon: "📅",
      iconBg: "bg-slate-100",
      valueColor: "text-slate-600",
    },
    {
      label: "Combustible",
      value: `$${calculateMonthlyFuelCost(data)}`,
      icon: "⛽",
      iconBg: "bg-amber-100",
      valueColor: "text-amber-600",
    },
  ];

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">

      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 rounded-xl p-2.5 text-xl">📊</div>
        <div>
          <h2 className="text-slate-800 font-bold text-lg">Reportes</h2>
          <p className="text-slate-400 text-xs">Resumen financiero del período</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card flex items-center gap-3"
          >
            <div className={`${card.iconBg} rounded-xl p-2.5 text-lg flex-shrink-0`}>
              {card.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {card.label}
              </p>
              <p className={`text-xl font-black mt-0.5 ${card.valueColor}`}>
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Ganancias diarias</h3>
            <p className="text-xs text-slate-400 mt-0.5">Julio 2024</p>
          </div>
          <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-medium">
            Semana actual
          </span>
        </div>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barSize={28} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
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
              <Bar dataKey="earnings" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detail Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <h3 className="text-sm font-bold text-slate-800 mb-4">Detalle por día</h3>
        <ul className="space-y-1">
          {data.map((day, index) => (
            <li
              key={index}
              className="flex justify-between items-center px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <span className="text-sm text-slate-500">{day.date}</span>
              <span className="text-sm font-bold text-emerald-600">
                ${day.earnings.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default ResultsPage;
