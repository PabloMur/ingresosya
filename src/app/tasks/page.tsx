"use client";
import React, { useState } from "react";
import { useRecoilState } from "recoil";
import { tasksAtom, Task } from "@/lib/Atoms";

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useRecoilState(tasksAtom);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = () => {
    if (newTaskTitle.trim() === "") return;
    const newTask: Task = {
      id: tasks.length + 1,
      title: newTaskTitle,
      status: "Pendiente",
    };
    setTasks((prev) => [...prev, newTask]);
    setNewTaskTitle("");
    setIsModalOpen(false);
  };

  const toggleTaskStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Pendiente" ? "Completada" : "Pendiente",
            }
          : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const pending = tasks.filter((t) => t.status === "Pendiente").length;
  const completed = tasks.filter((t) => t.status === "Completada").length;

  return (
    <div className="bg-[#FBF7F2] h-[90vh] w-full p-6 flex flex-col gap-5 overflow-y-auto">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 rounded-xl p-2.5 text-xl">✅</div>
          <div>
            <h2 className="text-[#2A2520] font-bold text-lg">Tareas</h2>
            <p className="text-[#8C7B6E] text-xs">
              {pending} pendientes · {completed} completadas
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#F0701C] hover:bg-[#D55F0F] transition-colors text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm"
        >
          + Nueva tarea
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  task.status === "Completada" ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <div>
                <p
                  className={`text-sm font-semibold ${
                    task.status === "Completada"
                      ? "line-through text-[#C4B5A8]"
                      : "text-[#2A2520]"
                  }`}
                >
                  {task.title}
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    task.status === "Pendiente"
                      ? "text-amber-500"
                      : "text-emerald-500"
                  }`}
                >
                  {task.status}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => toggleTaskStatus(task.id)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                  task.status === "Pendiente"
                    ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                    : "bg-[#F1E9DF] text-[#8C7B6E] hover:bg-[#E8DDD2]"
                }`}
              >
                {task.status === "Pendiente" ? "Completar" : "Desmarcar"}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FFF5EE] text-[#F0701C] hover:bg-[#FFE8D5] transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-12 text-[#8C7B6E]">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-sm font-medium">No tenés tareas todavía</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[340px] overflow-hidden border border-[#F1E9DF]">
            <div className="p-6">
              <h3 className="text-[#2A2520] font-bold text-base mb-4">Nueva tarea</h3>
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
                className="w-full p-2.5 border border-[#F1E9DF] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F0701C]/20 focus:border-[#F0701C] transition-colors"
                placeholder="Escribí el título de la tarea..."
                autoFocus
              />
            </div>
            <div className="border-t border-[#F1E9DF] p-4 flex gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 border border-[#F1E9DF] text-[#8C7B6E] px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#FBF7F2] transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddTask}
                className="flex-1 bg-[#F0701C] hover:bg-[#D55F0F] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                Agregar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
