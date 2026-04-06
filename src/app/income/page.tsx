const IncomePage = () => {
  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">

      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="bg-emerald-100 rounded-xl p-2.5 text-xl">💰</div>
        <div>
          <h2 className="text-slate-800 font-bold text-lg">Registro de Ingresos</h2>
          <p className="text-slate-400 text-xs">Completá los datos del día de trabajo</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card w-full p-6">
        <form className="space-y-5">

          {/* Row: Fecha + Horarios */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Día
              </label>
              <input
                type="date"
                className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Hora de inicio
              </label>
              <input
                type="time"
                className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Hora de finalización
              </label>
              <input
                type="time"
                className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Ingresos</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Total generado en la app ($)
                </label>
                <input
                  type="number"
                  className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Propinas recibidas en mano ($)
                </label>
                <input
                  type="number"
                  className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Caja</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Monto inicial en caja ($)
                </label>
                <input
                  type="number"
                  className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Monto final en caja ($)
                </label>
                <input
                  type="number"
                  className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Costo de combustible ($)
                </label>
                <input
                  type="number"
                  className="p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Guardar registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IncomePage;
