import { atom } from "recoil";

export const loaderAtom = atom({
  key: "loaderAtom",
  default: false,
});

export const foldableMenuAtom = atom({
  key: "foldableMenuAtom",
  default: false,
});

export const demoModeAtom = atom({
  key: "demoModeAtom",
  default: false,
});

export interface Task {
  id: number;
  title: string;
  status: "Pendiente" | "Completada";
}

export const tasksAtom = atom<Task[]>({
  key: "tasksAtom",
  default: [
    { id: 1, title: "Pagar monotributo", status: "Pendiente" },
    { id: 2, title: "Revisar gastos del mes", status: "Pendiente" },
    { id: 3, title: "Pagar la cochera", status: "Pendiente" },
  ],
});
