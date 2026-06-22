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
      <header className="bg-[#FBF7F2] h-[10vh] px-6 md:px-8 flex justify-between items-center border-b border-[#F1E9DF] relative z-10">
        <Logo />
        <WelcomeMessage />
        <BurgerBtn />
        <FoldableMenu />
      </header>
    )
  );
};

export { Header };
