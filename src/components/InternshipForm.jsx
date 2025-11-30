import { useState } from "react";
import { addInternship } from "../api/mockApi";

const InternshipForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc) return alert("Fill all fields");

    addInternship({ title, description: desc });
    onAdd();
    setTitle("");
    setDesc("");
  };

  return (
    <form className="p-4 border rounded" onSubmit={handleSubmit}>
      <h2 className="text-xl mb-2 font-semibold">Post New Internship</h2>

      <input
        type="text"
        placeholder="Internship Title"
        className="border p-2 mb-2 rounded w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="border p-2 mb-2 rounded w-full"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Internship
      </button>
    </form>
  );
};

export default InternshipForm;
