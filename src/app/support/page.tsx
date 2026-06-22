const SupportPage = () => {
  const inputClass =
    "p-2.5 w-full border border-[#F1E9DF] rounded-xl text-sm text-[#2A2520] focus:outline-none focus:ring-2 focus:ring-[#F0701C]/20 focus:border-[#F0701C] transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-[#8C7B6E] uppercase tracking-wider mb-1.5";

  const faqs = [
    {
      q: "¿Cómo registro mis gastos?",
      a: "Dirigite a la sección Costos y completá los campos del formulario.",
    },
    {
      q: "¿Cómo veo mi historial de ingresos?",
      a: "Podés ver tu historial en la sección Historial reciente del Dashboard.",
    },
    {
      q: "¿Cómo actualizo mi perfil?",
      a: "Andá a Perfil y hacé clic en el botón Editar para modificar tus datos.",
    },
  ];

  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-[#FBF7F2] overflow-y-auto w-full">

      <div className="flex items-center gap-3">
        <div className="bg-blue-100 rounded-xl p-2.5 text-xl">🛟</div>
        <div>
          <h2 className="text-[#2A2520] font-bold text-lg">Soporte</h2>
          <p className="text-[#8C7B6E] text-xs">Encontrá ayuda y contactanos</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-6">
        <h3 className="text-sm font-bold text-[#2A2520] mb-4">Preguntas frecuentes</h3>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#FBF7F2]">
              <p className="text-sm font-semibold text-[#2A2520]">{faq.q}</p>
              <p className="text-sm text-[#8C7B6E] mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-6">
        <h3 className="text-sm font-bold text-[#2A2520] mb-5">Envianos un mensaje</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Nombre</label>
              <input type="text" className={inputClass} placeholder="Tu nombre" />
            </div>
            <div>
              <label className={labelClass}>Correo electrónico</label>
              <input type="email" className={inputClass} placeholder="tu@email.com" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Mensaje</label>
            <textarea
              className={inputClass}
              placeholder="Describí tu consulta..."
              rows={4}
              style={{ resize: "none" }}
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#F0701C] hover:bg-[#D55F0F] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Enviar mensaje
            </button>
          </div>
        </form>
      </div>

      <div className="bg-[#2A2520] rounded-2xl p-6 flex items-center justify-between">
        <div>
          <p className="text-white font-bold text-sm">¿Necesitás ayuda urgente?</p>
          <p className="text-[#A89585] text-xs mt-1">
            Contactanos directo a soporte@ingresosya.com
          </p>
        </div>
        <button className="bg-[#F0701C] hover:bg-[#D55F0F] transition-colors text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex-shrink-0 shadow-sm">
          Contactar
        </button>
      </div>

    </div>
  );
};

export default SupportPage;
