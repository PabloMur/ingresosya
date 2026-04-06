import Link from "next/link";

const Logo = () => {
  return (
    <Link href={"/home"} className="flex items-center gap-2">
      <span className="bg-red-600 text-white font-black text-xs px-2 py-1 rounded-lg tracking-tight">
        IY
      </span>
      <h2 className="text-slate-800 font-bold text-base tracking-tight">
        IngresosYa
      </h2>
    </Link>
  );
};

export { Logo };
