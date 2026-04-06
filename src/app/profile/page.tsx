import { PersonalInfo } from "@/components/PersonalInfo";
import pencil from "../../../public/pencil.svg";
import Image from "next/image";
import Link from "next/link";

const ProfilePage = () => {
  return (
    <div className="p-6 h-[90vh] flex flex-col gap-6 bg-slate-50 overflow-y-auto w-full">

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-violet-100 rounded-xl p-2.5 text-xl">👤</div>
          <div>
            <h2 className="text-slate-800 font-bold text-lg">Mi Perfil</h2>
            <p className="text-slate-400 text-xs">Información personal de tu cuenta</p>
          </div>
        </div>
        <Link href={"/settings"}>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm">
            <Image src={pencil} alt="Editar" width={14} height={14} className="invert" />
            Editar
          </button>
        </Link>
      </div>

      {/* Personal Info */}
      <PersonalInfo />

      {/* Contact Data */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 className="text-sm font-bold text-slate-700 mb-4">Datos de contacto</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
            <span className="text-base">📧</span>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email</p>
              <p className="text-sm text-slate-700 font-medium">juan.perez@example.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
            <span className="text-base">📱</span>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Teléfono</p>
              <p className="text-sm text-slate-700 font-medium">+54 9 11 1234 5678</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
            <span className="text-base">📍</span>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dirección</p>
              <p className="text-sm text-slate-700 font-medium">Calle Falsa 123, Mar del Plata</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProfilePage;
