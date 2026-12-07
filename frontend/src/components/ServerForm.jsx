
import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({
  editingTask,
  setEditingTask,
  loadTasks,
}) {
  // STATE
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Mengisi form ketika memilih data untuk diedit
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  // Menyimpan atau mengupdate data
  const save = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        // UPDATE DATA
        await api.put(`/tasks/${editingTask.id}`, {
          title,
          description,
          completed: editingTask.completed,
        });
      } else {
        // TAMBAH DATA
        await api.post("/tasks", {
          title,
          description,
          completed: false,
        });
      }

      // Memuat ulang data dari backend
      await loadTasks();

      // Mengosongkan form
      setTitle("");
      setDescription("");
      setEditingTask(null);

      alert(
        editingTask
          ? "Task berhasil diperbarui!"
          : "Task berhasil ditambahkan!"
      );

    } catch (error) {
      console.error("Gagal menyimpan data:", error);

      alert(
        error.response?.data?.message ||
        "Gagal menyimpan data!"
      );
    }
  };

  // Membatalkan proses edit
  const cancelEdit = () => {
    setTitle("");
    setDescription("");
    setEditingTask(null);
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">
          {editingTask ? "Edit Task" : "Tambah Task"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={save}>
          <div className="mb-3">
            <label className="form-label">
              Title
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Masukkan title task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Description
            </label>

            <textarea
              className="form-control"
              rows="3"
              placeholder="Masukkan deskripsi task"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary me-2"
            type="submit"
          >
            {editingTask ? "Update" : "Save"}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
