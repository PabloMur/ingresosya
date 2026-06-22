"use client";
import { ExpenseCategory, workSessionsAtom } from "@/lib/Atoms";
import {
  formatMoney,
  getExpenseTotal,
  getNetIncome,
  getSessionLabel,
  sortSessionsDesc,
} from "@/lib/workSessions";
import { FormEvent, useMemo, useState } from "react";
import { useRecoilState } from "recoil";

const categories: ExpenseCategory[] = [
  "Combustible",
  "Monotributo",
  "Mantenimiento",
  "Comida",
  "Otros",
];

const CostEntryPage = () => {
  const [sessions, setSessions] = useRecoilState(workSessionsAtom);
  const orderedSessions = useMemo(() => sortSessionsDesc(sessions), [sessions]);
  const [selectedSessionId, setSelectedSessionId] = useState(
    orderedSessions[0]?.id.toString() || ""
  );
  const [category, setCategory] = useState<ExpenseCategory>("Combustible");
  const [description, setDescription] = useState("Carga extra");
  const [amount, setAmount] = useState("3500");

  const selectedSession = sessions.find(
    (session) => session.id.toString() === selectedSessionId
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSession) return;

    setSessions((current) =>
      current.map((session) =>
        session.id === selectedSession.id
          ? {
              ...session,
              expenses: [
                ...session.expenses,
                {
                  id: Date.now(),
                  category,
                  description,
                  amount: Number(amount) || 0,
                },
              ],
            }
          : session
      )
    );
    setDescription("");
    setAmount("");
  };

  const inputClass =
    "p-2.5 w-full border border-[#F1E9DF] rounded-xl text-sm text-[#2A2520] focus:outline-none focus:ring-2 focus:ring-[#F0701C]/20 focus:border-[#F0701C] transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-[#8C7B6E] uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-[#FBF7F2] overflow-y-auto w-full">
      <div className="flex items-center gap-3">
        <div className="bg-amber-100 rounded-xl p-2.5 text-xl">📋</div>
        <div>
          <h2 className="text-[#2A2520] font-bold text-lg">Agregar gasto</h2>
          <p className="text-[#8C7B6E] text-xs">Los gastos impactan directo en el neto de la jornada</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-5">
        <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-6">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className={labelClass}>Jornada</label>
              <select
                value={selectedSessionId}
                onChange={(event) => setSelectedSessionId(event.target.value)}
                className={inputClass}
              >
                {orderedSessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    {getSessionLabel(session.date)} · {session.platform} · neto {formatMoney(getNetIncome(session))}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Categoria</label>
                <select value={category} onChange={(event) => setCategory(event.target.value as ExpenseCategory)} className={inputClass}>
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Descripcion</label>
                <input value={description} onChange={(event) => setDescription(event.target.value)} className={inputClass} placeholder="Ej: Nafta, arreglo, comida" />
              </div>
              <div>
                <label className={labelClass}>Monto</label>
                <input type="number" value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} placeholder="0" />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="bg-[#F0701C] hover:bg-[#D55F0F] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                Agregar gasto
              </button>
            </div>
          </form>
        </div>

        <aside className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-5 h-fit">
          <p className="text-[10px] font-bold text-[#8C7B6E] uppercase tracking-widest">
            Impacto en jornada
          </p>
          {selectedSession ? (
            <>
              <h3 className="text-base font-black text-[#2A2520] mt-3">
                {getSessionLabel(selectedSession.date)} · {selectedSession.platform}
              </h3>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-[#FFF5EE] rounded-xl p-3">
                  <p className="text-[10px] font-bold text-[#F0701C] uppercase">Gastos</p>
                  <p className="text-lg font-black text-[#F0701C]">
                    {formatMoney(getExpenseTotal(selectedSession.expenses))}
                  </p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-emerald-700 uppercase">Neto</p>
                  <p className="text-lg font-black text-emerald-700">
                    {formatMoney(getNetIncome(selectedSession))}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {selectedSession.expenses.map((expense) => (
                  <li key={expense.id} className="flex justify-between gap-3 text-sm border-b border-[#F1E9DF] pb-2">
                    <span className="text-[#8C7B6E] truncate">{expense.category} · {expense.description}</span>
                    <span className="font-bold text-[#2A2520]">{formatMoney(expense.amount)}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-[#8C7B6E] mt-3">Cargá una jornada para poder asociar gastos.</p>
          )}
        </aside>
      </div>
    </div>
  );
};

export default CostEntryPage;
