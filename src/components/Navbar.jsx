import React from "react";

function Navbar({ currentPage, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo-box">✓</span>
        <span className="sidebar-brand-text">Habit Tracker</span>
      </div>

      <nav className="sidebar-nav">
        <button
          type="button"
          className={
            currentPage === "dashboard"
              ? "sidebar-btn active-sidebar-btn"
              : "sidebar-btn"
          }
          onClick={function () {
            onNavigate("dashboard");
          }}
        >
          Dashboard
        </button>

        <button
          type="button"
          className={
            currentPage === "habits"
              ? "sidebar-btn active-sidebar-btn"
              : "sidebar-btn"
          }
          onClick={function () {
            onNavigate("habits");
          }}
        >
          Habits
        </button>

        <button
          type="button"
          className={
            currentPage === "add-habit"
              ? "sidebar-btn active-sidebar-btn"
              : "sidebar-btn"
          }
          onClick={function () {
            onNavigate("add-habit");
          }}
        >
          + Add Habit
        </button>
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Navbar;
