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
        className="w-full flex items-center gap-3 p-3 rounded-lg text-[#A89585] hover:text-[#F0701C] hover:bg-white/6 transition-all duration-150 text-sm font-semibold"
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
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[320px] overflow-hidden border border-[#F1E9DF]">
            <div className="p-6 text-center">
              <div className="inline-flex bg-[#FFF5EE] rounded-2xl p-4 mb-4">
                <span className="text-2xl">🚪</span>
              </div>
              <p className="text-[#2A2520] font-bold text-lg">
                ¿Cerrar sesión?
              </p>
              <p className="text-[#8C7B6E] text-sm mt-1">
                Tendrás que volver a iniciar sesión para acceder.
              </p>
            </div>
            <div className="border-t border-[#F1E9DF] p-4 flex gap-2">
              <button
                className="flex-1 border border-[#F1E9DF] text-[#8C7B6E] px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#FBF7F2] transition-colors"
                onClick={handleModal}
              >
                Cancelar
              </button>
              <button
                className="flex-1 bg-[#F0701C] hover:bg-[#D55F0F] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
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
