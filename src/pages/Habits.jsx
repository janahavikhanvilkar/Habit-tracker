import React from "react";
import HabitList from "../components/HabitList";

function Habits({ habits, onNavigate, onToggleHabit, onDeleteHabit }) {
  const totalCount = habits.length;
  const completedCount = habits.filter(function (habit) {
    return habit.completed === true;
  }).length;

  return (
    <section className="page-box">
      <div className="habits-top-bar">
        <div>
          <h1 className="page-heading">My Habits</h1>
          <p className="page-subtext">
            Manage your daily habits. Mark them as completed when you're done.
          </p>
        </div>

        <div className="habits-top-actions">
          <div className="habits-progress-box">
            <span className="habits-progress-label">Today's Progress: </span>
            <strong className="habits-progress-value">
              {completedCount} of {totalCount} completed
            </strong>
          </div>

          <button
            type="button"
            className="primary-btn"
            onClick={function () {
              onNavigate("add-habit");
            }}
          >
            + Add Habit
          </button>
        </div>
      </div>

      <HabitList
        habits={habits}
        onToggleHabit={onToggleHabit}
        onDeleteHabit={onDeleteHabit}
      />
    </section>
  );
}

export default Habits;
