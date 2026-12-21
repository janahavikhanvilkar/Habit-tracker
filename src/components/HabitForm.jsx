import React, { useState } from "react";

function HabitForm({ onAddHabit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (trimmedTitle === "") {
      setErrorMessage("Please enter a habit name.");
      return;
    }

    onAddHabit(trimmedTitle, trimmedDescription);
    setTitle("");
    setDescription("");
    setErrorMessage("");
  }

  return (
    <section className="page-box">
      <div className="add-habit-header">
        <button type="button" className="back-link-btn" onClick={onCancel}>
          ← Back to Habits
        </button>
        <h1 className="page-heading">Add New Habit</h1>
        <p className="page-subtext">
          Create a new habit to track your daily progress.
        </p>
      </div>

      <div className="habit-form-card">
        {errorMessage !== "" && (
          <p className="error-message">{errorMessage}</p>
        )}

        <form className="habit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="habit-title">
              Habit Title *
            </label>
            <input
              id="habit-title"
              className="form-input"
              type="text"
              placeholder="e.g., Read a book"
              value={title}
              onChange={function (event) {
                setTitle(event.target.value);
              }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="habit-description">
              Description (Optional)
            </label>
            <textarea
              id="habit-description"
              className="form-input form-textarea"
              rows="3"
              placeholder="e.g., Read at least 10 pages daily"
              value={description}
              onChange={function (event) {
                setDescription(event.target.value);
              }}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Add Habit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default HabitForm;
