"use client";
import { useState } from "react";
import exit from "../../../public/exit.svg";
import Image from "next/image";
import { signOut } from "next-auth/react";
import { useRecoilState } from "recoil";
import { demoModeAtom } from "@/lib/Atoms";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const CloseSession = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [demoMode, setDemoMode] = useRecoilState(demoModeAtom);
  const { status } = useSession();
  const router = useRouter();

  const handleSignOut = () => {
    if (demoMode) {
      setDemoMode(false);
      router.push("/login");
    } else {
      signOut({ callbackUrl: "/", redirect: true });
    }
  };

  const handleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <div className="w-full flex justify-center items-center">
      <button
        className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/5 transition-all duration-150 text-sm font-semibold"
        onClick={handleModal}
      >
        <Image
          src={exit}
          alt="close session icon"
          width={15}
          height={15}
          className="opacity-60"
        />
        Cerrar Sesión
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[320px] overflow-hidden">
            <div className="p-6 text-center">
              <div className="inline-flex bg-red-100 rounded-2xl p-4 mb-4">
                <span className="text-2xl">🚪</span>
              </div>
              <p className="text-slate-800 font-bold text-lg">
                ¿Cerrar sesión?
              </p>
              <p className="text-slate-400 text-sm mt-1">
                Tendrás que volver a iniciar sesión para acceder.
              </p>
            </div>
            <div className="border-t border-slate-100 p-4 flex gap-2">
              <button
                className="flex-1 border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                onClick={handleModal}
              >
                Cancelar
              </button>
              <button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                onClick={handleSignOut}
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { CloseSession };
