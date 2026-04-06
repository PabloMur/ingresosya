"use client";
import Image from "next/image";
import googleIcon from "../../../public/google-icon.svg";
import { useSignin } from "@/hooks/uiHooks";

const LoginGoogleBtn = () => {
  const signIn = useSignin();

  const handleSignIn = () => signIn();

  return (
    <button
      className="w-full border border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-semibold px-5 py-3 rounded-xl flex justify-center items-center gap-3 shadow-sm hover:shadow-md transition-all duration-200 text-sm"
      onClick={handleSignIn}
    >
      <Image src={googleIcon} alt="google icon" width={18} height={18} />
      Continuar con Google
    </button>
  );
};

export { LoginGoogleBtn };
