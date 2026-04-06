const SettingsPage = () => {
  const inputClass =
    "p-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">

      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="bg-slate-200 rounded-xl p-2.5 text-xl">⚙️</div>
        <div>
          <h2 className="text-slate-800 font-bold text-lg">Configuraciones</h2>
          <p className="text-slate-400 text-xs">Personalizá tu cuenta</p>
        </div>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 className="text-sm font-bold text-slate-700 mb-5">Datos de perfil</h3>
        <form className="space-y-4">
          <div>
            <label className={labelClass}>Nombre</label>
            <input type="text" className={inputClass} placeholder="Tu nombre completo" />
          </div>
          <div>
            <label className={labelClass}>Correo electrónico</label>
            <input type="email" className={inputClass} placeholder="tu@email.com" />
          </div>
          <div>
            <label className={labelClass}>Contraseña</label>
            <input type="password" className={inputClass} placeholder="••••••••" />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 className="text-sm font-bold text-slate-700 mb-5">Notificaciones</h3>
        <form className="space-y-4">
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
            <div>
              <p className="text-sm font-medium text-slate-700">Notificaciones por email</p>
              <p className="text-xs text-slate-400">Recibí actualizaciones en tu correo</p>
            </div>
            <input
              type="checkbox"
              id="emailNotifications"
              className="w-4 h-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
            <div>
              <p className="text-sm font-medium text-slate-700">Notificaciones por SMS</p>
              <p className="text-xs text-slate-400">Recibí alertas en tu celular</p>
            </div>
            <input
              type="checkbox"
              id="smsNotifications"
              className="w-4 h-4 accent-red-600"
            />
          </label>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default SettingsPage;
