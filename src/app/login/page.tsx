"use client";
import Image from "next/image";
import backgroundDesktop from "../../../public/background.png";
import { LoginGoogleBtn } from "@/components/buttons/LoginGoogleBtn";
import { useProtectedPage, useGuestLogin } from "@/hooks/uiHooks";

const LoginPage = () => {
  useProtectedPage();
  const handleGuestLogin = useGuestLogin();

  return (
    <div className="h-screen w-full flex flex-col sm:flex-row bg-[#FBF7F2]">
      {/* Image side */}
      <div className="h-[260px] sm:h-full sm:w-[45%] relative overflow-hidden">
        <Image
          src={backgroundDesktop}
          alt="Illustrative image"
          fill
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#2A2520]/50 to-transparent" />
      </div>

      {/* Form side */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 sm:p-16">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-10">
            <span className="bg-[#F0701C] text-white font-black text-xs px-2 py-1 rounded-lg">
              IY
            </span>
            <span className="text-[#2A2520] font-bold text-base tracking-tight">
              IngresosYa
            </span>
          </div>

          <h2 className="font-bold text-2xl sm:text-3xl text-[#F0701C] w-full text-center">
            Bienvenido a IngresosYa!
          </h2>
          <p className="p-6 sm:text-xl text-[#2A2520]/80 font-bold text-center">
            Inicia Sesión
          </p>

          <LoginGoogleBtn />

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#F1E9DF]" />
            <span className="text-xs text-[#8C7B6E] font-medium">o</span>
            <div className="flex-1 h-px bg-[#F1E9DF]" />
          </div>

          <button
            onClick={handleGuestLogin}
            className="w-full flex items-center justify-center gap-2 border border-[#F1E9DF] text-[#8C7B6E] hover:bg-[#F1E9DF]/40 hover:border-[#D4C4B5] transition-colors px-4 py-3 rounded-xl text-sm font-semibold"
          >
            Explorar como invitado
          </button>

          <p className="text-xs text-[#C4B5A8] text-center mt-8">
            Al continuar, aceptás los términos y condiciones de IngresosYa.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
