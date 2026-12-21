import React from "react";

function Dashboard({ userName, habits, onNavigate }) {
  const totalHabits = habits.length;
  const completedHabits = habits.filter(function (habit) {
    return habit.completed === true;
  }).length;
  const remainingHabits = totalHabits - completedHabits;
  const progressPercent =
    totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);

  return (
    <section className="page-box">
      <div className="welcome-header">
        <h1 className="page-heading">Welcome back, {userName}!</h1>
        <p className="page-subtext">Stay consistent with your habits.</p>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon-circle stat-icon-total">◎</div>
          <p className="stat-label">Total Habits</p>
          <p className="stat-number">{totalHabits}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon-circle stat-icon-completed">✓</div>
          <p className="stat-label">Completed</p>
          <p className="stat-number completed-number">{completedHabits}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon-circle stat-icon-remaining">⧗</div>
          <p className="stat-label">Remaining</p>
          <p className="stat-number remaining-number">{remainingHabits}</p>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-top">
          <h2 className="section-title">Today's Progress</h2>
          <span className="progress-summary-text">
            {completedHabits} / {totalHabits} ({progressPercent}%)
          </span>
        </div>

        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: progressPercent + "%" }}
          ></div>
        </div>

        {totalHabits === 0 && (
          <p className="dashboard-empty-hint">
            No habits yet. Add your first habit to start tracking today's progress.
          </p>
        )}

        <div className="dashboard-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={function () {
              onNavigate("habits");
            }}
          >
            Manage Habits
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={function () {
              onNavigate("add-habit");
            }}
          >
            + Add Habit
          </button>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
