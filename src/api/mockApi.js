// src/api/mockApi.js

const STORAGE_KEY = "internships_data";

function readInternships() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function writeInternships(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getInternships() {
  return readInternships();
}

export function addInternship({ title, desc, applicants = [], tasks = [] }) {
  const list = readInternships();
  const newItem = {
    id: Date.now(),
    title,
    desc,
    applicants,
    tasks,
  };
  list.push(newItem);
  writeInternships(list);
}

export function addTask(internshipId, taskText) {
  const list = readInternships();

  const updated = list.map((item) =>
    item.id === internshipId
      ? {
          ...item,
          tasks: [
            ...(item.tasks || []),
            {
              task: taskText,
              status: "Pending", // ✅ default status
            },
          ],
        }
      : item
  );

  writeInternships(updated);
}
// ✅ Toggle task status between Pending / Completed
export function toggleTaskStatus(internshipId, taskIndex) {
  const list = readInternships();

  const updated = list.map((item) => {
    if (item.id !== internshipId) return item;

    const updatedTasks = (item.tasks || []).map((t, idx) => {
      if (idx !== taskIndex) return t;
      const current = t.status || "Pending";
      return {
        ...t,
        status: current === "Pending" ? "Completed" : "Pending",
      };
    });

    return { ...item, tasks: updatedTasks };
  });

  writeInternships(updated);
}
tasks: [
  { task: "Complete module 1", status: "Pending" },
  { task: "Submit report", status: "Completed" }
]


export function applyForInternship(internshipId, studentName) {
  const list = readInternships();
  const updated = list.map((item) =>
    item.id === internshipId
      ? {
          ...item,
          applicants: [...(item.applicants || []), studentName],
        }
      : item
  );
  writeInternships(updated);
}

// ✅ NEW: delete an internship by id
export function deleteInternship(internshipId) {
  const list = readInternships();
  const filtered = list.filter((item) => item.id !== internshipId);
  writeInternships(filtered);
}
