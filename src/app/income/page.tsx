"use client";
import { WorkSession, workSessionsAtom } from "@/lib/Atoms";
import { formatMoney, getNetIncome } from "@/lib/workSessions";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { useRecoilState } from "recoil";

const today = new Date().toISOString().slice(0, 10);

const IncomePage = () => {
  const router = useRouter();
  const [sessions, setSessions] = useRecoilState(workSessionsAtom);
  const [form, setForm] = useState({
    date: today,
    startTime: "18:00",
    endTime: "23:00",
    platform: "PedidosYa" as WorkSession["platform"],
    appIncome: "42000",
    cashTips: "2500",
    kilometers: "78",
    fuelCost: "7600",
    note: "Turno de prueba cargado en el mock.",
  });

  const preview = useMemo<WorkSession>(
    () => ({
      id: sessions.length + 1,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      platform: form.platform,
      appIncome: Number(form.appIncome) || 0,
      cashTips: Number(form.cashTips) || 0,
      kilometers: Number(form.kilometers) || 0,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Combustible de la jornada",
          amount: Number(form.fuelCost) || 0,
        },
      ],
      note: form.note,
    }),
    [form, sessions.length]
  );

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSessions((current) => [preview, ...current]);
    router.push("/home");
  };

  const inputClass =
    "p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 rounded-xl p-2.5 text-xl">💰</div>
          <div>
            <h2 className="text-slate-800 font-bold text-lg">Cargar jornada</h2>
            <p className="text-slate-400 text-xs">Ingresos, horas y combustible en un solo cierre</p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Neto estimado</p>
          <p className="text-xl font-black text-emerald-600">{formatMoney(getNetIncome(preview))}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card w-full p-6">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Dia</label>
                <input type="date" value={form.date} onChange={(e) => updateField("date", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Inicio</label>
                <input type="time" value={form.startTime} onChange={(e) => updateField("startTime", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Fin</label>
                <input type="time" value={form.endTime} onChange={(e) => updateField("endTime", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Plataforma</label>
                <select value={form.platform} onChange={(e) => updateField("platform", e.target.value)} className={inputClass}>
                  <option>PedidosYa</option>
                  <option>Rappi</option>
                  <option>Uber Eats</option>
                  <option>Mixto</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Resultado del turno</p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className={labelClass}>Ingresos app</label>
                  <input type="number" value={form.appIncome} onChange={(e) => updateField("appIncome", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Propinas</label>
                  <input type="number" value={form.cashTips} onChange={(e) => updateField("cashTips", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Combustible</label>
                  <input type="number" value={form.fuelCost} onChange={(e) => updateField("fuelCost", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Kilometros</label>
                  <input type="number" value={form.kilometers} onChange={(e) => updateField("kilometers", e.target.value)} className={inputClass} />
                </div>
              </div>
            </div>

            <div>
              <label className={labelClass}>Nota de la jornada</label>
              <textarea
                value={form.note}
                onChange={(e) => updateField("note", e.target.value)}
                className={inputClass}
                rows={3}
                style={{ resize: "none" }}
              />
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                Guardar jornada
              </button>
            </div>
          </form>
        </div>

        <aside className="bg-slate-900 text-white rounded-2xl p-5 shadow-card-md h-fit">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Preview</p>
          <p className="text-3xl font-black mt-2">{formatMoney(getNetIncome(preview))}</p>
          <p className="text-sm text-slate-300 mt-2">Esto es lo que verá el usuario en Inicio apenas guarde.</p>
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Bruto</p>
              <p className="font-black">{formatMoney(preview.appIncome + preview.cashTips)}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Gastos</p>
              <p className="font-black">{formatMoney(preview.expenses[0].amount)}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default IncomePage;
