import { useEffect, useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

type Task = {
    id: string;
    title: string;
    done: boolean;
    deadline?: string;
};

function TaskList() {
    const tasks = useTaskStore((state) => state.tasks);
    const fetchTasks = useTaskStore((state) => state.fetchTasks);
    const toggleDone = useTaskStore((state) => state.toggleDone);
    const deleteTask = useTaskStore((state) => state.deleteTask);
    const editTask = useTaskStore((state) => state.editTask);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDeadline, setEditDeadline] = useState("");

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const startEdit = (task: Task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
        setEditDeadline(task.deadline || "");
    };

    const saveEdit = async () => {
        if (editingId) {
            await editTask(editingId, editTitle, editDeadline);
            setEditingId(null);
            setEditTitle("");
            setEditDeadline("");
        }
    };

    if (tasks.length === 0)
        return <p className="text-center mt-5 text-gray-500">No tasks yet</p>;

    return (
        <div className="w-[500px] mx-auto mt-10 flex flex-col gap-3">
            {tasks.map((task: Task) => (
                <div
                    key={task.id}
                    className="flex justify-between items-center p-3 bg-white border rounded-lg shadow-sm"
                >
                    <div className="flex flex-col flex-1">
                        {editingId === task.id ? (
                            <>
                                <input
                                    className="border p-1 rounded mb-1"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                />
                                <input
                                    type="date"
                                    className="border p-1 rounded"
                                    value={editDeadline}
                                    onChange={(e) => setEditDeadline(e.target.value)}
                                />
                            </>
                        ) : (
                            <>
                                <span
                                    className={`text-lg ${task.done ? "line-through text-gray-400" : ""}`}
                                >
                                    {task.title}
                                </span>
                                {task.deadline && (
                                    <span className="text-sm text-gray-500">Deadline: {task.deadline}</span>
                                )}
                            </>
                        )}
                    </div>

                    <div className="flex gap-2">
                        {editingId === task.id ? (
                            <button
                                onClick={saveEdit}
                                className="px-3 py-1 bg-blue-500 text-white rounded"
                            >
                                Save
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => toggleDone(task.id)}
                                    className={`px-3 py-1 rounded text-white ${task.done ? "bg-red-500" : "bg-green-500"
                                        }`}
                                >
                                    {task.done ? "Undo" : "Done"}
                                </button>

                                <button
                                    onClick={() => startEdit(task)}
                                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="px-3 py-1 bg-gray-500 text-white rounded"
                                >
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TaskList;