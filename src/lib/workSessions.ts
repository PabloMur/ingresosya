import { WorkExpense, WorkSession } from "./Atoms";

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const formatMoney = (value: number) =>
  `$${Math.round(value).toLocaleString("es-AR")}`;

export const getSessionHours = (session: WorkSession) => {
  const start = toMinutes(session.startTime);
  const end = toMinutes(session.endTime);
  const minutes = end >= start ? end - start : end + 24 * 60 - start;
  return Math.max(minutes / 60, 0);
};

export const getExpenseTotal = (expenses: WorkExpense[]) =>
  expenses.reduce((total, expense) => total + expense.amount, 0);

export const getGrossIncome = (session: WorkSession) =>
  session.appIncome + session.cashTips;

export const getNetIncome = (session: WorkSession) =>
  getGrossIncome(session) - getExpenseTotal(session.expenses);

export const getHourlyNet = (session: WorkSession) => {
  const hours = getSessionHours(session);
  return hours > 0 ? getNetIncome(session) / hours : 0;
};

export const getSessionLabel = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("es-AR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });

export const sortSessionsDesc = (sessions: WorkSession[]) =>
  [...sessions].sort((a, b) => b.date.localeCompare(a.date));

export const getProductSummary = (sessions: WorkSession[]) => {
  const gross = sessions.reduce((total, session) => total + getGrossIncome(session), 0);
  const expenses = sessions.reduce(
    (total, session) => total + getExpenseTotal(session.expenses),
    0
  );
  const net = gross - expenses;
  const hours = sessions.reduce((total, session) => total + getSessionHours(session), 0);
  const kilometers = sessions.reduce((total, session) => total + session.kilometers, 0);

  return {
    gross,
    expenses,
    net,
    hours,
    kilometers,
    hourlyNet: hours > 0 ? net / hours : 0,
  };
};
