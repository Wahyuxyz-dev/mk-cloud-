
import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mengambil data dari backend
  const loadTasks = async () => {
    try {
      setLoading(true);

      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Memuat data ketika Dashboard dibuka
  useEffect(() => {
    loadTasks();
  }, []);

  // Menghitung jumlah task
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed === true
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.completed === false
  ).length;

  const progress = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div>
      <h2 className="mb-4">
        Dashboard Management Task
      </h2>

      {/* Dashboard Cards */}
      <div className="row">
        <DashboardCard
          title="Total Task"
          value={totalTasks}
          color="primary"
        />

        <DashboardCard
          title="Selesai"
          value={completedTasks}
          color="success"
        />

        <DashboardCard
          title="Belum Selesai"
          value={pendingTasks}
          color="danger"
        />

        <DashboardCard
          title="Progress"
          value={`${progress}%`}
          color="warning"
        />
      </div>

      {/* Form */}
      <ServerForm
        editingTask={editingTask}
        setEditingTask={setEditingTask}
        loadTasks={loadTasks}
      />

      {/* Table */}
      <ServerTable
        tasks={tasks}
        loading={loading}
        onEdit={setEditingTask}
        loadTasks={loadTasks}
      />
    </div>
  );
}

export default Dashboard;
