const SettingsPage = () => {
  const inputClass =
    "p-2.5 w-full border border-[#F1E9DF] rounded-xl text-sm text-[#2A2520] focus:outline-none focus:ring-2 focus:ring-[#F0701C]/20 focus:border-[#F0701C] transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-[#8C7B6E] uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-[#FBF7F2] overflow-y-auto w-full">

      <div className="flex items-center gap-3">
        <div className="bg-[#F1E9DF] rounded-xl p-2.5 text-xl">⚙️</div>
        <div>
          <h2 className="text-[#2A2520] font-bold text-lg">Configuraciones</h2>
          <p className="text-[#8C7B6E] text-xs">Personalizá tu cuenta</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-6">
        <h3 className="text-sm font-bold text-[#2A2520] mb-5">Datos de perfil</h3>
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
              className="bg-[#F0701C] hover:bg-[#D55F0F] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-6">
        <h3 className="text-sm font-bold text-[#2A2520] mb-5">Notificaciones</h3>
        <form className="space-y-4">
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#FBF7F2] cursor-pointer hover:bg-[#F1E9DF]/60 transition-colors">
            <div>
              <p className="text-sm font-medium text-[#2A2520]">Notificaciones por email</p>
              <p className="text-xs text-[#8C7B6E]">Recibí actualizaciones en tu correo</p>
            </div>
            <input
              type="checkbox"
              id="emailNotifications"
              className="w-4 h-4 accent-[#F0701C]"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#FBF7F2] cursor-pointer hover:bg-[#F1E9DF]/60 transition-colors">
            <div>
              <p className="text-sm font-medium text-[#2A2520]">Notificaciones por SMS</p>
              <p className="text-xs text-[#8C7B6E]">Recibí alertas en tu celular</p>
            </div>
            <input
              type="checkbox"
              id="smsNotifications"
              className="w-4 h-4 accent-[#F0701C]"
            />
          </label>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-[#F0701C] hover:bg-[#D55F0F] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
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
