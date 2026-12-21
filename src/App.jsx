import React, { useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Navbar from "./components/Navbar";
import HabitForm from "./components/HabitForm";

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("login");
  const [habits, setHabits] = useState([]);

  function handleLogin(userData) {
    setUser(userData);
    setCurrentPage("dashboard");
  }

  function handleRegister(userData) {
    setUser(userData);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    setUser(null);
    setCurrentPage("login");
  }

  function handleNavigate(page) {
    setCurrentPage(page);
  }

  function handleAddHabit(title, description) {
    const newHabit = {
      id: Date.now(),
      title: title,
      description: description,
      completed: false,
    };
    setHabits(habits.concat(newHabit));
    setCurrentPage("habits");
  }

  function handleToggleHabit(habitId) {
    const updatedHabits = habits.map(function (habit) {
      if (habit.id === habitId) {
        return {
          id: habit.id,
          title: habit.title,
          description: habit.description,
          completed: !habit.completed,
        };
      }
      return habit;
    });
    setHabits(updatedHabits);
  }

  function handleDeleteHabit(habitId) {
    const remainingHabits = habits.filter(function (habit) {
      return habit.id !== habitId;
    });
    setHabits(remainingHabits);
  }

  if (!user) {
    if (currentPage === "register") {
      return (
        <Register
          onRegister={handleRegister}
          onSwitchToLogin={function () {
            handleNavigate("login");
          }}
        />
      );
    }

    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={function () {
          handleNavigate("register");
        }}
      />
    );
  }

  const displayName =
    user.name && user.name.trim() !== "" ? user.name : "User";

  return (
    <div className="app-layout">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <div className="app-main-area">
        <header className="topbar">
          <div className="topbar-user">
            <span className="topbar-user-avatar">
              {displayName.charAt(0).toUpperCase()}
            </span>
            <span className="topbar-user-name">{displayName}</span>
          </div>
        </header>

        <main className="main-content">
          {currentPage === "dashboard" && (
            <Dashboard
              userName={displayName}
              habits={habits}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === "habits" && (
            <Habits
              habits={habits}
              onNavigate={handleNavigate}
              onToggleHabit={handleToggleHabit}
              onDeleteHabit={handleDeleteHabit}
            />
          )}

          {currentPage === "add-habit" && (
            <HabitForm
              onAddHabit={handleAddHabit}
              onCancel={function () {
                handleNavigate("habits");
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
