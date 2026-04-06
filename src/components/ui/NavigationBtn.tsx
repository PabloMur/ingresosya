"use client";
import Image from "next/image";
import Link from "next/link";
import { ReactNode, memo } from "react";
import { usePathname } from "next/navigation";

interface NavigationBtnProps {
  route: string;
  children: ReactNode;
  icon?: string;
  handler?: () => void;
  variant?: "dark" | "light";
}

const NavigationBtn = ({
  route,
  children,
  icon,
  handler,
  variant = "light",
}: NavigationBtnProps) => {
  const pathname = usePathname();
  const isActive = pathname === route;
  const isDark = variant === "dark";

  const baseClass = isDark
    ? `w-full rounded-lg transition-all duration-150 ${
        isActive
          ? "bg-white/10 border-l-[3px] border-red-500 text-white"
          : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border-l-[3px] border-transparent"
      }`
    : `w-full rounded-xl transition-all duration-150 ${
        isActive
          ? "bg-red-50 text-red-600 border-l-[3px] border-red-600"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-l-[3px] border-transparent"
      }`;

  return (
    <Link href={route} className={baseClass}>
      <div
        className="p-3 w-full flex items-center gap-3 cursor-pointer"
        onClick={handler || undefined}
      >
        {icon && (
          <Image
            src={icon}
            alt="icon"
            width={17}
            height={17}
            className={
              isDark
                ? "opacity-60 invert"
                : isActive
                ? "opacity-90"
                : "opacity-50"
            }
          />
        )}
        <span className="text-sm font-semibold">{children}</span>
      </div>
    </Link>
  );
};

export default memo(NavigationBtn);
