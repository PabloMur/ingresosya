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
          ? "bg-white/10 border-l-[3px] border-[#F0701C] text-white"
          : "text-[#A89585] hover:bg-white/6 hover:text-white border-l-[3px] border-transparent"
      }`
    : `w-full rounded-xl transition-all duration-150 ${
        isActive
          ? "bg-[#FFF5EE] text-[#F0701C] border-l-[3px] border-[#F0701C]"
          : "text-[#8C7B6E] hover:bg-[#F1E9DF]/60 hover:text-[#2A2520] border-l-[3px] border-transparent"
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
