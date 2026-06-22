"use client";
import { useRecoilValue } from "recoil";
import { tasksAtom } from "@/lib/Atoms";
import Link from "next/link";

const TasksAuxSidebar = () => {
  const tasks = useRecoilValue(tasksAtom);
  const pending = tasks.filter((t) => t.status === "Pendiente");

  return (
    <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-bold text-[#8C7B6E] uppercase tracking-widest">
          Tareas pendientes
        </p>
        {pending.length > 0 && (
          <span className="text-[10px] font-bold bg-[#FFF5EE] text-[#F0701C] px-2 py-0.5 rounded-full">
            {pending.length}
          </span>
        )}
      </div>

      {pending.length === 0 ? (
        <p className="text-xs text-[#8C7B6E] text-center py-3">Sin tareas pendientes</p>
      ) : (
        <ul className="space-y-1">
          {pending.slice(0, 4).map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#FBF7F2] transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-amber-400" />
              <span className="text-xs text-[#2A2520] font-medium leading-tight truncate">
                {task.title}
              </span>
            </li>
          ))}
        </ul>
      )}

      {pending.length > 4 && (
        <Link
          href="/tasks"
          className="block text-center text-[10px] text-[#8C7B6E] hover:text-[#2A2520] font-medium mt-2 transition-colors"
        >
          Ver {pending.length - 4} más
        </Link>
      )}

      {pending.length > 0 && (
        <Link
          href="/tasks"
          className="block text-center text-[10px] text-[#F0701C] hover:text-[#D55F0F] font-semibold mt-3 transition-colors"
        >
          Ver todas →
        </Link>
      )}
    </div>
  );
};

export { TasksAuxSidebar };
