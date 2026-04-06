"use client";
import { useRecoilState } from "recoil";
import { demoModeAtom } from "@/lib/Atoms";
import { useRouter } from "next/navigation";

const DemoBanner = () => {
  const [demoMode, setDemoMode] = useRecoilState(demoModeAtom);
  const router = useRouter();

  if (!demoMode) return null;

  const handleExit = () => {
    setDemoMode(false);
    router.push("/login");
  };

  return (
    <div className="w-full bg-amber-400 text-amber-900 text-xs font-semibold flex items-center justify-center gap-3 py-2 px-4">
      <span>Estás explorando en modo invitado. Los datos mostrados son de ejemplo.</span>
      <button
        onClick={handleExit}
        className="underline underline-offset-2 hover:text-amber-950 transition-colors whitespace-nowrap"
      >
        Crear cuenta
      </button>
    </div>
  );
};

export { DemoBanner };
