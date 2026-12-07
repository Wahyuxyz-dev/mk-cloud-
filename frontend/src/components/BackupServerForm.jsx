
import { useState } from "react";
import api from "../services/api";

function ServerForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const save = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", {
        title,
        description
      });

      window.location.reload();
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Gagal menyimpan data!");
    }
  };

  return (
    <form onSubmit={save}>
      <div className="mb-3">
        <label>Title</label>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label>Description</label>
        <textarea
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Save
      </button>
    </form>
  );
}

export default ServerForm;
