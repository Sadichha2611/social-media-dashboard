import Sidebar from "../components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Overview from "./Overview";
import Platforms from "./Platforms";
import "../styles/dashboard.css";

function Dashboard({ sidebarOpen, closeSidebar }) {
  return (
    <div className="dashboard-layout">
      <Sidebar sidebarOpen={sidebarOpen} closeSidebar={closeSidebar} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/platforms" element={<Platforms />} />
        </Routes>
      </main>
    </div>
  );
}

export default Dashboard;
