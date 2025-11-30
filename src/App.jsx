import { useState } from "react";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import "./App.css";

export default function App() {
  const [role, setRole] = useState(null);

  // 🎯 Landing page (role selection)
  if (!role) {
    return (
      <div className="landing-root">
        <div className="landing-card">
          <h1 className="landing-title">Remote Internship Platform</h1>
          <p className="landing-subtitle">
            Manage and evaluate remote internships with dedicated portals for
            admins and students.
          </p>

          <div className="landing-buttons">
            <button
              className="landing-btn admin-btn"
              onClick={() => setRole("admin")}
            >
              Admin
            </button>

            <button
              className="landing-btn student-btn"
              onClick={() => setRole("student")}
            >
              Student
            </button>
          </div>

          <p className="landing-caption">
            Admins can post internships, track progress and review reports.  
            Students can apply, view tasks and receive mentor feedback.
          </p>
        </div>
      </div>
    );
  }

  // 🎯 Dashboards (with back buttons already wired)
  if (role === "admin") return <AdminDashboard onBack={() => setRole(null)} />;
  if (role === "student") return <StudentDashboard onBack={() => setRole(null)} />;

  return null;
}
