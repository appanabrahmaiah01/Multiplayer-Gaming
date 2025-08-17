 import React, { useState } from "react";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [breadcrumbItems, setBreadcrumbItems] = useState([
    { label: "Dashboard", link: "#" },
  ]);
  const [content, setContent] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Sidebar toggle function
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleMenuClick = (menu, breadcrumb) => {
    setActiveMenu(menu);
    setBreadcrumbItems(breadcrumb);
  };

  const renderPlaceholder = (title, path) => (
    <div className="placeholder-page">
      <h2>🚧 {title} Page</h2>
      <p>
        This page is not yet implemented. Continue prompting to add content and
        functionality to this section.
      </p>
      <small>Path: {path}</small>
    </div>
  );

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${!sidebarOpen ? "collapsed-sidebar" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">M</div>
          <div className="brand-name">Multiplayers</div>
        </div>
        <nav className="sidebar-nav">
          <h4>Overview</h4>
          <a
            href="#"
            className={activeMenu === "Dashboard" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Dashboard", [{ label: "Dashboard", link: "#" }]);
              setContent(null);
            }}
          >
            Dashboard
          </a>
          <a
            href="#"
            className={activeMenu === "Analytics" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Analytics", [
                { label: "Dashboard", link: "#" },
                { label: "Analytics", link: "#" },
              ]);
              setContent(renderPlaceholder("Analytics", "/analytics"));
            }}
          >
            Analytics
          </a>

          <h4>Management</h4>
          <a
            href="#"
            className={activeMenu === "User Management" ? "active" : ""}
            onClick={() => {
              handleMenuClick("User Management", [
                { label: "Dashboard", link: "#" },
                { label: "User Management", link: "#" },
              ]);
              setContent(null);
            }}
          >
            User Management <span className="badge">142</span>
          </a>
          <a
            href="#"
            className={activeMenu === "Game Management" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Game Management", [
                { label: "Dashboard", link: "#" },
                { label: "Game Management", link: "#" },
              ]);
              setContent(renderPlaceholder("Game Management", "/game-management"));
            }}
          >
            Game Management <span className="badge">38</span>
          </a>
          <a
            href="#"
            className={activeMenu === "Tournaments" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Tournaments", [
                { label: "Dashboard", link: "#" },
                { label: "Tournaments", link: "#" },
              ]);
              setContent(renderPlaceholder("Tournaments", "/tournaments"));
            }}
          >
            Tournaments <span className="badge">145</span>
          </a>
          <a
            href="#"
            className={activeMenu === "Payments" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Payments", [
                { label: "Dashboard", link: "#" },
                { label: "Payments", link: "#" },
              ]);
              setContent(renderPlaceholder("Payments", "/payments"));
            }}
          >
            Payments <span className="badge green">NEW</span>
          </a>
          <a
            href="#"
            className={activeMenu === "Reports" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Reports", [
                { label: "Dashboard", link: "#" },
                { label: "Reports", link: "#" },
              ]);
              setContent(renderPlaceholder("Reports", "/reports"));
            }}
          >
            Reports
          </a>

          <h4>Configuration</h4>
          <a
            href="#"
            className={activeMenu === "Frontend Settings" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Frontend Settings", [
                { label: "Dashboard", link: "#" },
                { label: "Frontend Settings", link: "#" },
              ]);
              setContent(renderPlaceholder("Frontend Settings", "/frontend-settings"));
            }}
          >
            Frontend Settings
          </a>
          <a
            href="#"
            className={activeMenu === "Global Settings" ? "active" : ""}
            onClick={() => {
              handleMenuClick("Global Settings", [
                { label: "Dashboard", link: "#" },
                { label: "Global Settings", link: "#" },
              ]);
              setContent(renderPlaceholder("Global Settings", "/global-settings"));
            }}
          >
            Global Settings
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button className="hamburger-btn" onClick={toggleSidebar}>
              ☰
            </button>
            <div className="breadcrumbs">
              {breadcrumbItems.map((item, index) => (
                <span key={index}>
                  <a href={item.link}>{item.label}</a>
                  {index < breadcrumbItems.length - 1 && <span> &gt; </span>}
                </span>
              ))}
            </div>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search users, games, tournaments..." />
            </div>
            <button className="icon-button notification-bell">🔔</button>
            <div className="avatar">AO</div>
          </div>
        </header>

        {/* Content area */}
        {content || (
          <>
            {/* Stats cards */}
            <div className="stats-grid">
              <div className="stats-card">
                <div className="icon bg-blue">👥</div>
                <h4>2,486</h4>
                <p>Total Users</p>
                <span className="trend up">↑ 12.5% vs last month</span>
              </div>
              <div className="stats-card">
                <div className="icon bg-purple">🎮</div>
                <h4>143</h4>
                <p>Active Games</p>
                <span className="trend up">↑ 8.2% vs last month</span>
              </div>
              <div className="stats-card">
                <div className="icon bg-orange">🏆</div>
                <h4>24</h4>
                <p>Live Tournaments</p>
                <span className="trend down">↓ 3.1% vs last month</span>
              </div>
              <div className="stats-card">
                <div className="icon bg-green">💰</div>
                <h4>$84,235</h4>
                <p>Revenue</p>
                <span className="trend up">↑ 15.3% vs last month</span>
              </div>
            </div>

            {/* Table */}
            <section className="table-container">
              <div className="table-header">
                <h3>User Management</h3>
                <div className="table-actions">
                  <button className="btn">Export</button>
                  <button className="btn primary">+ Add User</button>
                </div>
              </div>

              <div className="filters">
                <select>
                  <option>All Statuses</option>
                </select>
                <select>
                  <option>All Roles</option>
                </select>
                <select>
                  <option>Last 30 days</option>
                </select>
                <span className="filter-tag">Status: Active ✕</span>
                <span className="filter-tag">Role: Player ✕</span>
              </div>

              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <input type="checkbox" />
                    </td>
                    <td>
                      <div className="user-info">
                        <div className="avatar small">JD</div>
                        <div>
                          <strong>John Doe</strong>
                          <div className="subtext">ID: JD</div>
                        </div>
                      </div>
                    </td>
                    <td>john.doe@example.com</td>
                    <td>Player</td>
                    <td>
                      <span className="status-badge active">Active</span>
                    </td>
                    <td>Mar 15, 2024</td>
                    <td>2 hours ago</td>
                  </tr>
                </tbody>
              </table>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
