import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" });
  const [filter, setFilter] = useState({ status: "", priority: "" });
  const [error, setError] = useState("");

  // Editing state: which task is being edited, and its temporary values
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", description: "" });

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadTasks = async () => {
    try {
      const params = {};
      if (filter.status) params.status = filter.status;
      if (filter.priority) params.priority = filter.priority;
      const { data } = await api.get("/tasks", { params });
      setTasks(data);
    } catch (err) {
      if (err.response?.status === 401) logout();
      else setError("Could not load tasks");
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const addTask = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/tasks", form);
      setForm({ title: "", description: "", priority: "medium" });
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add task");
    }
  };

  // Open the edit boxes with the task's current values
  const startEdit = (task) => {
    setError("");
    setEditingId(task._id);
    setEditForm({ title: task.title, description: task.description || "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError("");
  };

  // Save changes through PUT /tasks/:id
  const saveEdit = async (id) => {
    if (!editForm.title.trim()) {
      setError("Title is required");
      return;
    }
    try {
      await api.put(`/tasks/${id}`, editForm);
      setEditingId(null);
      setError("");
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save changes");
    }
  };

  const toggleStatus = async (task) => {
    const status = task.status === "pending" ? "completed" : "pending";
    await api.put(`/tasks/${task._id}`, { status });
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  const box = { padding: 8, marginRight: 8, marginBottom: 8 };

  return (
    <div style={{ maxWidth: 700, margin: "30px auto", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>{user?.name}'s Tasks</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={addTask} style={{ marginBottom: 20 }}>
        <input
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={box}
        />
        <input
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={box}
        />
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          style={box}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" style={box}>Add Task</button>
      </form>

      <div style={{ marginBottom: 20 }}>
        <span>Filter: </span>
        <select
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          style={box}
        >
          <option value="">All status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={filter.priority}
          onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
          style={box}
        >
          <option value="">All priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {tasks.length === 0 && <p>No tasks yet. Add one above.</p>}

      {tasks.map((task) => (
        <div
          key={task._id}
          style={{ border: "1px solid #888", borderRadius: 6, padding: 12, marginBottom: 10 }}
        >
          {editingId === task._id ? (
            // Edit mode: show input boxes with Save and Cancel
            <div>
              <input
                placeholder="Title"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                style={box}
              />
              <input
                placeholder="Description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                style={box}
              />
              <button onClick={() => saveEdit(task._id)} style={{ marginRight: 8 }}>
                Save
              </button>
              <button onClick={cancelEdit}>Cancel</button>
            </div>
          ) : (
            // Normal mode: show the task
            <div>
              <strong style={{ textDecoration: task.status === "completed" ? "line-through" : "none" }}>
                {task.title}
              </strong>
              <span style={{ marginLeft: 10, fontSize: 12 }}>
                [{task.priority}] [{task.status}]
              </span>
              {task.description && <p style={{ margin: "6px 0" }}>{task.description}</p>}
              <div>
                <button onClick={() => toggleStatus(task)} style={{ marginRight: 8 }}>
                  {task.status === "pending" ? "Mark complete" : "Mark pending"}
                </button>
                <button onClick={() => startEdit(task)} style={{ marginRight: 8 }}>
                  Edit
                </button>
                <button onClick={() => deleteTask(task._id)}>Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}