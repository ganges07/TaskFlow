
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/api";

import {
  LayoutDashboard,
  ListTodo,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  CircleDashed,
  Trash2,
  Pencil,
  CalendarDays,
  ArrowUpRight,
  X,
  RefreshCw
} from "lucide-react";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTasks = async () => {
    try {
      const result = await getTasks();
      setTasks(result.data || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load tasks. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(fetchTasks);
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (title.trim().length < 3) {
      setError("Task title must contain at least 3 characters.");
      setSuccess("");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null
    };

    try {
      if (editingId) {
        await updateTask(editingId, taskData);
        setSuccess("Task updated successfully.");
      } else {
        await createTask(taskData);
        setSuccess("Task created successfully.");
      }

      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save task. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(
      task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : ""
    );
    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusChange = async (task) => {
    const nextStatus =
      task.status === "Pending"
        ? "In Progress"
        : task.status === "In Progress"
        ? "Completed"
        : "Pending";

    try {
      await updateTask(task._id, { status: nextStatus });
      setSuccess(`Task moved to ${nextStatus}.`);
      setError("");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update task status."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);

      if (editingId === id) {
        resetForm();
      }

      setSuccess("Task deleted successfully.");
      setError("");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete task."
      );
    }
  };

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const filteredTasks = tasks.filter(task => {
    const query = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      (task.description || "").toLowerCase().includes(query);

    const matchesStatus =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ListTodo size={23} />
          </div>
          <span>TaskFlow</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <div className="nav-item active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </div>

          <div className="nav-item">
            <ListTodo size={19} />
            <span>All Tasks</span>
          </div>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">TF</div>
          <div className="profile-info">
            <strong>TaskFlow User</strong>
            <span>Personal Workspace</span>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            <span>Workspace active</span>
          </div>
        </header>

        <main className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h1>Welcome back!</h1>
              <p>Organize your work and stay on top of your tasks.</p>
            </div>

            <div className="welcome-icon">
              <LayoutDashboard size={30} />
            </div>
          </section>

          {error && (
            <div className="alert error-alert">
              <span>{error}</span>
              <button onClick={() => setError("")} aria-label="Dismiss error">
                <X size={16} />
              </button>
            </div>
          )}

          {success && (
            <div className="alert success-alert">
              <span>{success}</span>
              <button onClick={() => setSuccess("")} aria-label="Dismiss message">
                <X size={16} />
              </button>
            </div>
          )}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tasks</span>
                <div className="stat-icon purple">
                  <ListTodo size={20} />
                </div>
              </div>
              <h2>{tasks.length}</h2>
              <p>All your tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending</span>
                <div className="stat-icon orange">
                  <Clock size={20} />
                </div>
              </div>
              <h2>{pending}</h2>
              <p>Waiting to start</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>In Progress</span>
                <div className="stat-icon blue">
                  <CircleDashed size={20} />
                </div>
              </div>
              <h2>{inProgress}</h2>
              <p>Currently working</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <div className="stat-icon green">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <h2>{completed}</h2>
              <p>Successfully finished</p>
            </div>
          </section>

          <section className="content-grid">
            <div className="panel add-panel">
              <div className="panel-heading">
                <div>
                  <h2>{editingId ? "Edit Task" : "Create a task"}</h2>
                  <p>
                    {editingId
                      ? "Update your task details."
                      : "Add something you want to accomplish."}
                  </p>
                </div>

                <div className="heading-icon">
                  {editingId ? <Pencil size={19} /> : <Plus size={21} />}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <label htmlFor="task-title">Task title</label>
                <input
                  id="task-title"
                  type="text"
                  placeholder="e.g. Complete project documentation"
                  value={title}
                  onChange={event => setTitle(event.target.value)}
                  maxLength={100}
                  required
                />

                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  placeholder="Add more details about this task..."
                  value={description}
                  onChange={event => setDescription(event.target.value)}
                  maxLength={500}
                  rows={4}
                />

                <label htmlFor="task-priority">Priority</label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={event => setPriority(event.target.value)}
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>

                <label htmlFor="task-date">Due Date</label>
                <input
                  id="task-date"
                  type="date"
                  value={dueDate}
                  onChange={event => setDueDate(event.target.value)}
                />

                <button
                  className="primary-button"
                  type="submit"
                  disabled={saving}
                >
                  {saving ? (
                    <RefreshCw size={17} className="spin" />
                  ) : (
                    <Plus size={18} />
                  )}
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Save Changes"
                    : "Create Task"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={resetForm}
                  >
                    Cancel Editing
                  </button>
                )}
              </form>
            </div>

            <div className="panel tasks-panel">
              <div className="panel-heading">
                <div>
                  <h2>Your Tasks</h2>
                  <p>Track and manage your work.</p>
                </div>

                <span className="task-total">
                  {tasks.length} tasks
                </span>
              </div>

              <div className="task-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>

                <select
                  value={filter}
                  onChange={event => setFilter(event.target.value)}
                  aria-label="Filter tasks by status"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {loading ? (
                <div className="empty-state">
                  <RefreshCw size={28} className="spin" />
                  <p>Loading tasks...</p>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <ListTodo size={36} />
                  <h3>No tasks found</h3>
                  <p>
                    {tasks.length === 0
                      ? "Create your first task to get started."
                      : "Try changing your search or filter."}
                  </p>
                </div>
              ) : (
                <div className="task-list">
                  {filteredTasks.map(task => (
                    <article className="task-card" key={task._id}>
                      <div className="task-info">
                        <h3>{task.title}</h3>

                        <p>
                          {task.description ||
                            "No description provided."}
                        </p>

                        {task.dueDate && (
                          <div className="due-date">
                            <CalendarDays size={14} />
                            <span>Due {formatDate(task.dueDate)}</span>
                          </div>
                        )}

                        <div className="tags">
                          <span
                            className={`priority ${task.priority.toLowerCase()}`}
                          >
                            {task.priority}
                          </span>

                          <span
                            className={`status ${task.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {task.status}
                          </span>
                        </div>
                      </div>

                      <div className="actions">
                        <button
                          className="status-btn"
                          onClick={() => handleStatusChange(task)}
                          title="Change task status"
                        >
                          Change Status
                          <ArrowUpRight size={15} />
                        </button>

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(task)}
                          title="Edit task"
                          aria-label={`Edit ${task.title}`}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(task._id)}
                          title="Delete task"
                          aria-label={`Delete ${task.title}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>TaskFlow</span>
            <span>Stay organized. Get things done.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
