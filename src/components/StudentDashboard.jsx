import { useEffect, useState } from "react";
import { getInternships, applyForInternship } from "../api/mockApi";
import "./StudentDashboard.css";

export default function StudentDashboard({ onBack }) {
  const [studentName, setStudentName] = useState("");
  const [internships, setInternships] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setInternships(getInternships());
  }, []);

  const refreshInternships = () => {
    setInternships(getInternships());
  };

  const handleApply = (id) => {
    if (!studentName.trim()) {
      alert("Please enter your name before applying.");
      return;
    }
    applyForInternship(id, studentName);
    alert("Applied successfully!");
    refreshInternships();
  };

  const myInternships = internships.filter((int) =>
    (int.applicants || []).includes(studentName)
  );

  const myTasks = myInternships.flatMap((int) =>
  (int.tasks || []).map((t) => ({
    internshipTitle: int.title,
    task: t.task,
    status: t.status || "Pending",
  }))
);


  const overviewStats = {
    totalInternships: internships.length,
    myApplications: myInternships.length,
    myTasks: myTasks.length,
  };

  return (
    <div className="student-dashboard-wrapper">
      {/* SIDEBAR */}
      <aside className="student-sidebar">
        <h2 className="student-logo">STUDENT</h2>

        <button
          className={`student-side-btn ${activeTab === "overview" ? "student-active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={`student-side-btn ${activeTab === "browse" ? "student-active" : ""}`}
          onClick={() => setActiveTab("browse")}
        >
          Browse Internships
        </button>

        <button
          className={`student-side-btn ${activeTab === "applications" ? "student-active" : ""}`}
          onClick={() => setActiveTab("applications")}
        >
          My Applications
        </button>

        <button
          className={`student-side-btn ${activeTab === "tasks" ? "student-active" : ""}`}
          onClick={() => setActiveTab("tasks")}
        >
          My Tasks
        </button>

        <button
          className={`student-side-btn ${activeTab === "settings" ? "student-active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>

        <button className="student-side-btn student-logout">Logout</button>
      </aside>

      {/* MAIN AREA */}
      <div className="student-main">

        {/* ✅ STUDENT TOP NAVBAR WITH BACK BUTTON */}
        <div className="student-topbar">
          <h2>Student Dashboard</h2>

          <button className="student-back-btn" onClick={onBack}>
            ⬅ Back to role selection
          </button>
        </div>

        {/* CONTENT */}
        <div className="student-content">
          {activeTab === "overview" && <StudentOverview stats={overviewStats} />}

          {activeTab === "browse" && (
            <BrowseInternships
              internships={internships}
              studentName={studentName}
              onApply={handleApply}
              studentNameValue={studentName}
              setStudentName={setStudentName}
            />
          )}

          {activeTab === "applications" && (
            <ApplicationsView myInternships={myInternships} />
          )}

          {activeTab === "tasks" && <TasksView myTasks={myTasks} />}

          {activeTab === "settings" && <StudentSettings />}
        </div>
      </div>
    </div>
  );
}

/* ===== SUB COMPONENTS ===== */

function StudentOverview({ stats }) {
  return (
    <>
      <h3 className="student-section-title">Overview</h3>
      <div className="student-stats-grid">
        <div className="student-stats-card">
          <h4>Total Internships</h4>
          <p>{stats.totalInternships}</p>
        </div>
        <div className="student-stats-card">
          <h4>My Applications</h4>
          <p>{stats.myApplications}</p>
        </div>
        <div className="student-stats-card">
          <h4>My Tasks</h4>
          <p>{stats.myTasks}</p>
        </div>
      </div>
    </>
  );
}

function BrowseInternships({
  internships,
  onApply,
  studentNameValue,
  setStudentName,
}) {
  return (
    <>
      <h3 className="student-section-title">Browse Internships</h3>

      <div className="student-card">
        <input
          type="text"
          placeholder="Enter your name before applying"
          value={studentNameValue}
          onChange={(e) => setStudentName(e.target.value)}
        />
      </div>

      {internships.length === 0 && <p>No internships available yet.</p>}

      {internships.map((post) => (
        <div key={post.id} className="student-card student-int-item">
          <h3 className="student-int-title">{post.title}</h3>
          <p className="student-int-desc">{post.desc}</p>
          <p className="student-small-line">
            Applicants: {post.applicants?.length || 0}
          </p>

          <button className="student-apply-btn" onClick={() => onApply(post.id)}>
            Apply
          </button>
        </div>
      ))}
    </>
  );
}

function ApplicationsView({ myInternships }) {
  return (
    <>
      <h3 className="student-section-title">My Applications</h3>
      {myInternships.length === 0 ? (
        <p>You have not applied to any internships yet.</p>
      ) : (
        myInternships.map((post) => (
          <div key={post.id} className="student-card student-int-item">
            <h3 className="student-int-title">{post.title}</h3>
            <p className="student-int-desc">{post.desc}</p>
          </div>
        ))
      )}
    </>
  );
}

function TasksView({ myTasks }) {
  return (
    <>
      <h3 className="student-section-title">My Tasks</h3>
      {myTasks.length === 0 ? (
        <p>No tasks assigned to you yet.</p>
      ) : (
        <div className="student-card">
          <ul className="student-task-list">
            {myTasks.map((t, idx) => (
              <li key={idx}>
                <strong>{t.internshipTitle}:</strong> {t.task}{" "}
                <span
                  className={
                    "student-task-status " +
                    (t.status === "Completed"
                      ? "student-task-status-completed"
                      : "student-task-status-pending")
                  }
                >
                  {t.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}


function StudentSettings() {
  return (
    <>
      <h3 className="student-section-title">Settings</h3>
      <div className="student-card">
        <p>This is a placeholder for student settings.</p>
      </div>
    </>
  );
}
