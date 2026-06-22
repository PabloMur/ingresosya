"use client";
import { CloseSession } from "./buttons/CloseSession";
import NavigationBtn from "./ui/NavigationBtn";
import settings from "../../public/settings.svg";
import income from "../../public/income.svg";
import cost from "../../public/cost.svg";
import profile from "../../public/profile.svg";
import reports from "../../public/reports.svg";
import home from "../../public/home.svg";
import support from "../../public/support.svg";
import tasks from "../../public/tasks.svg";
import { useHideComponent } from "@/hooks/uiHooks";

const Sidebar = () => {
  const active = !useHideComponent(["/", "/login", "/welcome"]);

  return (
    active && (
      <aside className="hidden bg-[#2A2520] border-r border-[#3D2F26] h-[90vh] md:w-[220px] md:min-w-[220px] md:flex flex-col justify-between items-center">
        <ul className="flex flex-col justify-start items-start w-full p-3 gap-0.5 mt-2">
          <NavigationBtn route={"/home"} icon={home} variant="dark">
            Inicio
          </NavigationBtn>
          <NavigationBtn route={"/profile"} icon={profile} variant="dark">
            Perfil
          </NavigationBtn>
          <NavigationBtn route={"/settings"} icon={settings} variant="dark">
            Configuraciones
          </NavigationBtn>
          <NavigationBtn route={"/reports"} icon={reports} variant="dark">
            Reportes
          </NavigationBtn>
          <NavigationBtn route={"/cost-entry"} icon={cost} variant="dark">
            Costos
          </NavigationBtn>
          <NavigationBtn route={"/income"} icon={income} variant="dark">
            Ingresos
          </NavigationBtn>
          <NavigationBtn route={"/tasks"} icon={tasks} variant="dark">
            Tareas
          </NavigationBtn>
          <NavigationBtn route={"/support"} icon={support} variant="dark">
            Soporte
          </NavigationBtn>
        </ul>

        <div className="pb-5 w-full px-3">
          <div className="border-t border-[#3D2F26] pt-3">
            <CloseSession />
          </div>
        </div>
      </aside>
    )
  );
};

export { Sidebar };
