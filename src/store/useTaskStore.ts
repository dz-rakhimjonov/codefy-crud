import { create } from "zustand";

type Task = {
    id: string;
    title: string;
    done: boolean;
    deadline?: string;
};

type TaskStore = {
    tasks: Task[];
    fetchTasks: () => Promise<void>;
    addTask: (task: Omit<Task, "id">) => Promise<void>;
    toggleDone: (id: string) => void;
    deleteTask: (id: string) => Promise<void>;
    editTask: (id: string, title: string, deadline?: string) => Promise<void>;
};

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],

    fetchTasks: async () => {
        const res = await fetch("https://69aa7fb0e051e9456fa19139.mockapi.io/data");
        const data: Task[] = await res.json();
        set({ tasks: data });
    },

    addTask: async (task) => {
        const res = await fetch("https://69aa7fb0e051e9456fa19139.mockapi.io/data", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task),
        });
        const newTask: Task = await res.json();
        set((state) => ({ tasks: [...state.tasks, newTask] }));
    },

    toggleDone: (id) => {
        set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        }));
    },

    deleteTask: async (id) => {
        await fetch(`https://69aa7fb0e051e9456fa19139.mockapi.io/data/${id}`, {
            method: "DELETE",
        });
        set((state) => ({
            tasks: state.tasks.filter((t) => t.id !== id),
        }));
    },

    editTask: async (id, title, deadline) => {
        const res = await fetch(`https://69aa7fb0e051e9456fa19139.mockapi.io/data/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, deadline }),
        });
        const updatedTask: Task = await res.json();
        set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
        }));
    },
}));