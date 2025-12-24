import { NavLink } from "react-router-dom";
import "../styles/dashboard.css";

function Sidebar({ sidebarOpen, closeSidebar }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <h2 className="sidebar-title">Analytics</h2>

      <nav className="nav">
        <NavLink
          to="/"
          end
          onClick={closeSidebar}
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Overview
        </NavLink>

        <NavLink
          to="/platforms"
          onClick={closeSidebar}
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Platforms
        </NavLink>

        <NavLink to="#" className="nav-item">
          Engagement
        </NavLink>

        <NavLink to="#" className="nav-item">
          Growth
        </NavLink>

        <NavLink to="#" className="nav-item">
          Reports
        </NavLink>

        <NavLink to="#" className="nav-item">
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
