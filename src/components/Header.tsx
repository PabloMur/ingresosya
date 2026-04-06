"use client";
import { useHideComponent } from "@/hooks/uiHooks";
import { Logo } from "./ui/Logo";
import { BurgerBtn } from "@/components/buttons/BurguerBtn";
import { FoldableMenu } from "./FoldableMenu";
import { WelcomeMessage } from "./ui/WelcomeMessage";

const Header = () => {
  const active = !useHideComponent(["/", "/login", "/welcome"]);

  return (
    active && (
      <header className="bg-white h-[10vh] px-6 md:px-8 flex justify-between items-center border-b border-slate-200 shadow-sm relative z-10">
        <Logo />
        <WelcomeMessage />
        <BurgerBtn />
        <FoldableMenu />
      </header>
    )
  );
};

export { Header };
