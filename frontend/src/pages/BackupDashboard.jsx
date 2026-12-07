
import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";
import ServerForm from "../components/ServerForm";

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">
        Dashboard
      </h2>

      <div className="row">
        <DashboardCard
          title="Total Server"
          value="12"
          color="primary"
        />

        <DashboardCard
          title="Running"
          value="8"
          color="success"
        />

        <DashboardCard
          title="Stopped"
          value="3"
          color="danger"
        />

        <DashboardCard
          title="Maintenance"
          value="1"
          color="warning"
        />
      </div>

      {/* Form Tambah Data */}
      <div className="card shadow p-3 mt-4">
        <h5>Tambah Data Server</h5>
        <ServerForm />
      </div>

      {/* Tabel Data Server */}
      <ServerTable />
    </div>
  );
}

export default Dashboard;
