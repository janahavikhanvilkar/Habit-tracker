import React from "react";

function HabitItem({ habit, onToggleHabit, onDeleteHabit }) {
  return (
    <div
      className={
        habit.completed ? "habit-item habit-item-done" : "habit-item"
      }
    >
      <div className="habit-item-left">
        <input
          type="checkbox"
          className="habit-checkbox"
          checked={habit.completed}
          onChange={function () {
            onToggleHabit(habit.id);
          }}
        />

        <div className="habit-details">
          <h3
            className={
              habit.completed ? "habit-title habit-title-done" : "habit-title"
            }
          >
            {habit.title}
          </h3>

          {habit.description && habit.description !== "" && (
            <p className="habit-description">{habit.description}</p>
          )}
        </div>
      </div>

      <div className="habit-item-right">
        <span
          className={
            habit.completed
              ? "status-badge status-completed"
              : "status-badge status-pending"
          }
        >
          {habit.completed ? "Completed" : "Pending"}
        </span>

        <button
          type="button"
          className="toggle-btn"
          onClick={function () {
            onToggleHabit(habit.id);
          }}
        >
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button
          type="button"
          className="delete-btn"
          onClick={function () {
            onDeleteHabit(habit.id);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
