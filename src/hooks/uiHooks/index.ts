// hooks/uiHooks.ts
import { useRecoilState } from "recoil";
import { usePathname, useRouter } from "next/navigation";
import { foldableMenuAtom, loaderAtom, demoModeAtom } from "@/lib/Atoms";
import { useSession, signOut, signIn } from "next-auth/react";
import { useEffect, useState } from "react";
import { APIgetWeather } from "@/lib/ApiCall";
import burger from "../../../public/burger-menu-svgrepo-com.svg";
import cross from "../../../public/cross-svgrepo-com.svg";

export const useLoader = (): [boolean, () => void] => {
  const [loaderState, setLoaderState] = useRecoilState(loaderAtom);
  const toggleLoader = () => setLoaderState((prevState) => !prevState);
  return [loaderState, toggleLoader];
};

export const useHideComponent = (routes: string[]): boolean => {
  const pathname = usePathname();

  // Retorna true si la ruta actual coincide con alguna de las rutas en el array
  return routes.includes(pathname);
};

export const useGoto = () => {
  const router = useRouter();
  return (route: string) => {
    router.push(route);
  };
};

export const useProtectedPage = () => {
  const { status } = useSession();
  const [demoMode] = useRecoilState(demoModeAtom);
  const goto = useGoto();
  if (!demoMode && status === "unauthenticated") {
    goto("/login");
  }
};

export const useSignin = () => {
  return () => {
    signIn("google", { callbackUrl: "/home" });
  };
};
export const useHandleLogout = () => {
  const [, setDemoMode] = useRecoilState(demoModeAtom);
  const { status } = useSession();
  return () => {
    if (status === "authenticated") {
      signOut({ callbackUrl: "/" });
    } else {
      setDemoMode(false);
    }
  };
};

export const useGuestLogin = () => {
  const [, setDemoMode] = useRecoilState(demoModeAtom);
  const goto = useGoto();
  return () => {
    setDemoMode(true);
    goto("/home");
  };
};

export const useStartBtnHook = () => {
  const goto = useGoto();
  const { status } = useSession();
  const [demoMode] = useRecoilState(demoModeAtom);

  return () => {
    if (status === "unauthenticated" && !demoMode) goto("/login");
    else goto("/home");
  };
};

export const useWeather = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    try {
      const weatherData = await APIgetWeather();
      setData(weatherData);
    } catch (error) {
      setError("Error al cargar el clima");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return { data, loading, error };
};

//Este hook lo que permite es ver el stado del atomo ligado al menu desplegable y ademas me retorna una funcion para activar
//desactivar el mencionado menu
export const useBurgerBtn = () => {
  const [menuState, setMenuState] = useRecoilState(foldableMenuAtom);

  const handleMenuState = () => {
    setMenuState(!menuState);
  };

  return { menuState, handleMenuState, burger, cross };
};

export const useFoldableMenu = () => {
  const [menuActive, setMenuState] = useRecoilState(foldableMenuAtom);
  const handleMenuState = () => {
    setMenuState(!menuActive);
  };
  return { menuActive, handleMenuState };
};

export const useWelcomeMessage = () => {
  const { data: session, status } = useSession();
  const [demoMode] = useRecoilState(demoModeAtom);
  const active = status === "authenticated" || demoMode;
  const firstName = demoMode ? "Invitado" : session?.user?.name?.split(" ")[0];
  const firstLetterName = demoMode ? "I" : firstName?.[0];

  return { active, firstName, firstLetterName };
};
