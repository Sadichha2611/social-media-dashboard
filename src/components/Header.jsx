import "../styles/dashboard.css";

function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <h1 className="logo-text">Social Media Dashboard</h1>
      </div>

      <div className="header-center">
        <input
          type="text"
          placeholder="Search analytics..."
          className="search-input"
        />
      </div>

      <div className="header-right">
        <select className="date-select">
          <option>Today</option>
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="profile-img"
        />
      </div>
    </header>
  );
}

export default Header;
