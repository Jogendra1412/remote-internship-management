import { useState } from "react";
import { addTask } from "../api/mockApi";

const TaskList = ({ internshipId }) => {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (!task.trim()) return;
    addTask(internshipId, task);
    setTask("");
    alert("Task added!");
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold">Tasks</h4>

      <input
        type="text"
        placeholder="New Task"
        className="border p-1 rounded mr-2"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button
        className="bg-purple-600 text-white px-3 py-1 rounded"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
};

export default TaskList;
