const CostEntryPage = () => {
  const inputClass =
    "p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors";
  const labelClass =
    "block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5";
  const saveBtn =
    "bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm";

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">

      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="bg-amber-100 rounded-xl p-2.5 text-xl">📋</div>
        <div>
          <h2 className="text-slate-800 font-bold text-lg">Registro de Costos</h2>
          <p className="text-slate-400 text-xs">Ingresá tus gastos del día</p>
        </div>
      </div>

      {/* Combustible */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-lg">⛽</span>
          <h3 className="text-sm font-bold text-slate-700">Combustible</h3>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Monto ($)</label>
              <input type="number" className={inputClass} placeholder="0.00" />
            </div>
            <div>
              <label className={labelClass}>Fecha</label>
              <input type="date" className={inputClass} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className={saveBtn}>Guardar</button>
          </div>
        </form>
      </div>

      {/* Monotributo */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-lg">🧾</span>
          <h3 className="text-sm font-bold text-slate-700">Monotributo</h3>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Monto ($)</label>
              <input type="number" className={inputClass} placeholder="0.00" />
            </div>
            <div>
              <label className={labelClass}>Fecha</label>
              <input type="date" className={inputClass} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className={saveBtn}>Guardar</button>
          </div>
        </form>
      </div>

      {/* Otros costos */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-lg">🗂️</span>
          <h3 className="text-sm font-bold text-slate-700">Otros costos</h3>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className={labelClass}>Descripción</label>
              <input
                type="text"
                className={inputClass}
                placeholder="Ej: Reparación"
              />
            </div>
            <div>
              <label className={labelClass}>Monto ($)</label>
              <input type="number" className={inputClass} placeholder="0.00" />
            </div>
            <div>
              <label className={labelClass}>Fecha</label>
              <input type="date" className={inputClass} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className={saveBtn}>Guardar</button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default CostEntryPage;
