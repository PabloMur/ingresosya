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

export type ExpenseCategory =
  | "Combustible"
  | "Monotributo"
  | "Mantenimiento"
  | "Comida"
  | "Otros";

export interface WorkExpense {
  id: number;
  category: ExpenseCategory;
  description: string;
  amount: number;
}

export interface WorkSession {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  platform: "PedidosYa" | "Rappi" | "Uber Eats" | "Mixto";
  appIncome: number;
  cashTips: number;
  kilometers: number;
  expenses: WorkExpense[];
  note?: string;
}

export const workSessionsAtom = atom<WorkSession[]>({
  key: "workSessionsAtom",
  default: [
    {
      id: 1,
      date: "2026-05-12",
      startTime: "11:00",
      endTime: "16:30",
      platform: "PedidosYa",
      appIncome: 38200,
      cashTips: 2500,
      kilometers: 72,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Nafta turno mediodia",
          amount: 7200,
        },
        {
          id: 2,
          category: "Comida",
          description: "Almuerzo",
          amount: 3800,
        },
      ],
      note: "Buen volumen en zona centro.",
    },
    {
      id: 2,
      date: "2026-05-13",
      startTime: "18:00",
      endTime: "23:30",
      platform: "Mixto",
      appIncome: 45600,
      cashTips: 4100,
      kilometers: 86,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Carga parcial",
          amount: 8400,
        },
      ],
      note: "La noche rindio mejor que el mediodia.",
    },
    {
      id: 3,
      date: "2026-05-14",
      startTime: "10:30",
      endTime: "15:00",
      platform: "Rappi",
      appIncome: 29800,
      cashTips: 1800,
      kilometers: 58,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Proporcional del dia",
          amount: 5900,
        },
        {
          id: 2,
          category: "Mantenimiento",
          description: "Cadena y aceite",
          amount: 6500,
        },
      ],
    },
    {
      id: 4,
      date: "2026-05-15",
      startTime: "17:30",
      endTime: "22:00",
      platform: "PedidosYa",
      appIncome: 33700,
      cashTips: 2200,
      kilometers: 61,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Nafta",
          amount: 6100,
        },
      ],
    },
    {
      id: 5,
      date: "2026-05-16",
      startTime: "12:00",
      endTime: "18:00",
      platform: "Mixto",
      appIncome: 52300,
      cashTips: 5300,
      kilometers: 94,
      expenses: [
        {
          id: 1,
          category: "Combustible",
          description: "Tanque",
          amount: 9600,
        },
        {
          id: 2,
          category: "Otros",
          description: "Estacionamiento",
          amount: 1800,
        },
      ],
      note: "Mejor dia de la semana.",
    },
  ],
});
