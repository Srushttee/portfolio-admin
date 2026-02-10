import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import "./styles/admin.css";

export default function App() {
  return (
    <AdminLayout>
      <Dashboard />
    </AdminLayout>
  );
}
