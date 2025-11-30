import { useState } from "react";
import {
  addInternship,
  getInternships,
  addTask,
  deleteInternship,
  toggleTaskStatus,   // ✅ add this
} from "../api/mockApi";

import "./AdminDashboard.css";

export default function AdminDashboard({ onBack }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [internships, setInternships] = useState(getInternships());
  const [activeTab, setActiveTab] = useState("overview");

  const refreshInternships = () => {
    setInternships(getInternships());
  };

  const handleAddInternship = () => {
    if (!title || !desc) {
      alert("Please fill all fields!");
      return;
    }

    addInternship({
      title,
      desc,
      applicants: [],
      tasks: [],
    });

    refreshInternships();
    setTitle("");
    setDesc("");
  };

  const handleDeleteInternship = (id) => {
    if (!window.confirm("Are you sure you want to delete this internship?"))
      return;
    deleteInternship(id);
    refreshInternships();
  };

  const totalInternships = internships.length;
  const totalApplicants = internships.reduce(
    (sum, i) => sum + (i.applicants?.length || 0),
    0
  );
  const totalTasks = internships.reduce(
    (sum, i) => sum + (i.tasks?.length || 0),
    0
  );

  return (
    <div className="dashboard-wrapper">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">ADMIN</h2>

        <button
          className={`side-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Dashboard
        </button>
        <button
          className={`side-btn ${activeTab === "post" ? "active" : ""}`}
          onClick={() => setActiveTab("post")}
        >
          Post Internship
        </button>
        <button
          className={`side-btn ${
            activeTab === "internships" ? "active" : ""
          }`}
          onClick={() => setActiveTab("internships")}
        >
          Internships
        </button>
        <button
          className={`side-btn ${
            activeTab === "applicants" ? "active" : ""
          }`}
          onClick={() => setActiveTab("applicants")}
        >
          Applicants
        </button>
        <button
          className={`side-btn ${activeTab === "tasks" ? "active" : ""}`}
          onClick={() => setActiveTab("tasks")}
        >
          Tasks
        </button>
        <button
          className={`side-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>

        <button className="side-btn logout">Logout</button>
      </aside>

      {/* MAIN AREA */}
      <div className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <h2>Admin Dashboard</h2>
          <button className="back-btn" onClick={onBack}>
            ⬅ Back to role selection
          </button>
        </div>

        <div className="content">
          {activeTab === "overview" && (
            <Overview
              totalInternships={totalInternships}
              totalApplicants={totalApplicants}
              totalTasks={totalTasks}
            />
          )}

          {activeTab === "post" && (
            <PostInternship
              title={title}
              desc={desc}
              setTitle={setTitle}
              setDesc={setDesc}
              handleAddInternship={handleAddInternship}
            />
          )}

          {activeTab === "internships" && (
            <InternshipList
              internships={internships}
              onDelete={handleDeleteInternship}
            />
          )}

          {activeTab === "applicants" && (
            <ApplicantsView internships={internships} />
          )}

          {activeTab === "tasks" && (
            <TasksView
              internships={internships}
              refreshInternships={refreshInternships}
            />
          )}

          {activeTab === "settings" && <SettingsView />}
        </div>
      </div>
    </div>
  );
}

/* ===== SUB COMPONENTS ===== */

function Overview({ totalInternships, totalApplicants, totalTasks }) {
  return (
    <>
      <h3 className="section-title">Overview</h3>
      <div className="stats-grid">
        <div className="stats-card">
          <h4>Total Internships</h4>
          <p>{totalInternships}</p>
        </div>
        <div className="stats-card">
          <h4>Total Applicants</h4>
          <p>{totalApplicants}</p>
        </div>
        <div className="stats-card">
          <h4>Total Tasks</h4>
          <p>{totalTasks}</p>
        </div>
      </div>
    </>
  );
}

function PostInternship({ title, desc, setTitle, setDesc, handleAddInternship }) {
  return (
    <>
      <h3 className="section-title">Post a New Internship</h3>
      <div className="card">
        <input
          type="text"
          placeholder="Internship Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Internship Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows="4"
        ></textarea>

        <button className="save-btn" onClick={handleAddInternship}>
          Add Internship
        </button>
      </div>
    </>
  );
}

function InternshipList({ internships, onDelete }) {
  return (
    <>
      <h3 className="section-title">All Internships</h3>
      {internships.length === 0 && <p>No internships added yet.</p>}

      {internships.map((post) => (
        <div key={post.id} className="card internship-item">
          <div className="internship-header-row">
            <h3 className="internship-title">{post.title}</h3>

            <button
              className="delete-btn"
              onClick={() => onDelete(post.id)}
            >
              Delete
            </button>
          </div>

          <p className="internship-desc">{post.desc}</p>
          <p className="small-line">
            Applicants: {post.applicants?.length || 0} | Tasks:{" "}
            {post.tasks?.length || 0}
          </p>
        </div>
      ))}
    </>
  );
}

function ApplicantsView({ internships }) {
  const rows = [];
  internships.forEach((int) => {
    (int.applicants || []).forEach((a) => {
      rows.push({ intern: a, internship: int.title });
    });
  });

  return (
    <>
      <h3 className="section-title">Applicants</h3>
      {rows.length === 0 ? (
        <p>No applicants yet.</p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Intern</th>
                <th>Internship</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.intern}</td>
                  <td>{r.internship}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function TasksView({ internships, refreshInternships }) {
  return (
    <>
      <h3 className="section-title">Tasks</h3>
      {internships.length === 0 && <p>No internships added yet.</p>}

      {internships.map((int) => (
        <div key={int.id} className="card internship-item">
          <h3 className="internship-title">{int.title}</h3>
          <InternshipTasks
            internship={int}
            refreshInternships={refreshInternships}
          />
        </div>
      ))}
    </>
  );
}

function InternshipTasks({ internship, refreshInternships }) {
  const [task, setTask] = useState("");

  const handleAddTask = () => {
    if (!task.trim()) return;
    addTask(internship.id, task);
    setTask("");
    refreshInternships();
  };

  const handleToggleStatus = (index) => {
    toggleTaskStatus(internship.id, index);
    refreshInternships();
  };

  return (
    <>
      <div className="task-section">
        <strong>Tasks:</strong>

        {(!internship.tasks || internship.tasks.length === 0) && (
          <p className="empty-text">No tasks added.</p>
        )}

        {(internship.tasks || []).map((t, idx) => {
          const status = t.status || "Pending";
          const isCompleted = status === "Completed";

          return (
            <div className="task-row" key={idx}>
              <span
                className={
                  "task-text" + (isCompleted ? " task-text-done" : "")
                }
              >
                {t.task}
              </span>

              <span
                className={
                  "task-status " +
                  (isCompleted ? "task-status-completed" : "task-status-pending")
                }
              >
                {status}
              </span>

              <button
                className="save-btn small"
                onClick={() => handleToggleStatus(idx)}
              >
                {isCompleted ? "Mark Pending" : "Mark Completed"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="task-input">
        <input
          type="text"
          placeholder="Add a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="save-btn small" onClick={handleAddTask}>
          Add
        </button>
      </div>
    </>
  );
}


function SettingsView() {
  return (
    <>
      <h3 className="section-title">Settings</h3>
      <div className="card">
        <p>This is a placeholder for settings (profile, preferences, etc.).</p>
      </div>
    </>
  );
}
