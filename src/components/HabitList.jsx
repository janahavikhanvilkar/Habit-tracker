import React from "react";
import HabitItem from "./HabitItem";

function HabitList({ habits, onToggleHabit, onDeleteHabit }) {
  if (habits.length === 0) {
    return (
      <div className="empty-state-card">
        <p className="empty-state-text">
          No habits yet. Add your first habit!
        </p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map(function (habit) {
        return (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggleHabit={onToggleHabit}
            onDeleteHabit={onDeleteHabit}
          />
        );
      })}
    </div>
  );
}

export default HabitList;
