import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const API = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.error("Unable to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    try {
      await axios.post(API, { title: task });
      setTask("");
      fetchTasks();
    } catch (error) {
      alert("Unable to add task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (error) {
      alert("Unable to delete task");
    }
  };

  return (
    <div className="container">
      <h1>Task Management App</h1>
      <p>React.js + Node.js + Express.js</p>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          maxLength="100"
          required
        />
        <button type="submit">Add Task</button>
      </form>

      <h2>My Tasks</h2>
      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            {item.title}
            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;