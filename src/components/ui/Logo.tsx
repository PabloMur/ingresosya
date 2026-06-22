import Link from "next/link";

const Logo = () => {
  return (
    <Link href={"/home"} className="flex items-center gap-2">
      <span className="bg-[#F0701C] text-white font-black text-xs px-2 py-1 rounded-lg tracking-tight">
        IY
      </span>
      <h2 className="text-[#2A2520] font-bold text-base tracking-tight">
        IngresosYa
      </h2>
    </Link>
  );
};

export { Logo };
