import { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask, updateTask } from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const loadTasks = async () => {
    const data = await getTasks(token);
    setTasks(data);
  };

  const handleAdd = async () => {
    await addTask(title, token);
    setTitle("");
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id, token);
    loadTasks();
  };

  const handleToggle = async (task) => {
    await updateTask(task._id, { completed: !task.completed }, token);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}>Add</button>

      {tasks.map((t) => (
        <div key={t._id}>
          <span
            style={{ textDecoration: t.completed ? "line-through" : "none" }}
          >
            {t.title}
          </span>

          <button onClick={() => handleToggle(t)}>✔</button>
          <button onClick={() => handleDelete(t._id)}>❌</button>
        </div>
      ))}
    </div>
  );
}