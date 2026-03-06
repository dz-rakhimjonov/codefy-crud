import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore"
import LoadingButton from "@mui/lab/LoadingButton";
function AddTask() {
    const [title, setTitle] = useState("");
    const [deadline, setDeadline] = useState("");
    const [loading, setLoading] = useState(false);

    const addTask = useTaskStore((state) => state.addTask);

    const handleAdd = async () => {
        if (!title) return;

        setLoading(true);
        await addTask({ title, done: false, deadline });
        setLoading(false);

        setTitle("");
        setDeadline("");
    };
    return (
        <div className="border-[#f5f5f5] w-[500px] mx-auto mt-[40px] rounded-lg p-4 flex flex-col items-center justify-center bg-[#f5f5f5] border-2">
            <h1 className="text-3xl">Add task</h1>
            <div className="flex gap-4 mb-5" >

                <input className="mt-5 border-1 rounded-lg  p-2" value={title}
                    onChange={(e) => setTitle(e.target.value)} type="text" placeholder="title" />
                <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="border mt-5 border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <LoadingButton
                onClick={handleAdd}
                loading={loading}
                variant="contained"
                className=" w-full py-1 text-xl rounded-lg"
            >
                Add
            </LoadingButton>
        </div>
    )
}
export default AddTask;