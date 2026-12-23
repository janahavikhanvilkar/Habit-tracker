# Habit Tracker Using React (Vite)

A simple, frontend-only Habit Tracker web application built with **React** and **Vite**. Users can sign in or register in demo mode, view their daily progress summary on the Dashboard, add new habits, mark habits as completed or undo completion, and delete habits.

---

## VERCEL
https://habit-tracker-rho-blue-46.vercel.app/

## Project Structure

```text
habit-tracker/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    ├── pages/
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── Dashboard.jsx
    │   └── Habits.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── AuthForm.jsx
    │   ├── HabitForm.jsx
    │   ├── HabitList.jsx
    │   └── HabitItem.jsx
    └── data/
        └── sampleHabits.js
```

---

## Core React & JavaScript Concepts Used

1. **Components & JSX**
   - Every UI part is split into reusable function components (`Login`, `Register`, `Dashboard`, `Habits`, `Navbar`, `AuthForm`, `HabitForm`, `HabitList`, `HabitItem`) instead of putting everything in `App.jsx`.
   - JSX lets us write HTML-like markup inside JavaScript functions.

2. **React State (`useState`)**
   - `App.jsx` holds shared state:
     - `user`: stores the signed-in demo user's `{ name, email }` object (or `null` when logged out). Passwords are never stored in state.
     - `currentPage`: tracks which screen is active (`"login"`, `"register"`, `"dashboard"`, `"habits"`, or `"add-habit"`).
     - `habits`: starts as an empty array (`[]`) with zero preloaded habits so every habit is added manually by the user.
   - Form components (`AuthForm.jsx`, `HabitForm.jsx`, `Login.jsx`, `Register.jsx`) use local `useState` for controlled input values, password visibility toggles, and validation error messages.

3. **Props (Passing Data & Functions Down)**
   - `App.jsx` passes state values (`userName`, `habits`, `currentPage`) and callback functions (`onLogin`, `onRegister`, `onLogout`, `onNavigate`, `onAddHabit`, `onToggleHabit`, `onDeleteHabit`) down to child components via props.

4. **Controlled Inputs**
   - Every `<input>` in `AuthForm.jsx` and `HabitForm.jsx` binds `value={stateVariable}` and `onChange` to update React state on every keystroke.

5. **Event Handlers**
   - `onSubmit` handlers call `event.preventDefault()` so the browser does not reload the page on form submission.
   - `onClick` and `onChange` handlers trigger state updates for navigation, logout, adding habits, toggling completion, and deleting habits.

6. **Conditional Rendering**
   - `App.jsx` checks `if (!user)` to show `Login` or `Register`, and renders `Navbar` + `Dashboard` or `Habits` when signed in.
   - `AuthForm.jsx` shows the Full Name and Confirm Password fields only when `mode === "register"`, and displays the error banner only when `errorMessage !== ""`.
   - `HabitList.jsx` checks `if (habits.length === 0)` to display `"No habits yet. Add your first habit!"` when all habits are removed.
   - `HabitItem.jsx` shows `"Completed"` or `"Pending"` and `"Undo"` or `"Complete"` based on `habit.completed`.

7. **List Rendering with `key` and Array Methods**
   - `.map()` renders each habit object in `HabitList.jsx` as a `<HabitItem key={habit.id} ... />` and updates a single habit in `handleToggleHabit`.
   - `.filter()` removes a habit by `id` in `handleDeleteHabit` and counts completed habits in `Dashboard.jsx` and `Habits.jsx`.
   - `.concat()` adds a new habit object to the `habits` array without mutating the existing state array.
   - `.trim()` removes leading and trailing spaces before validating form inputs.

8. **Frontend Validation**
   - `Login.jsx` checks for non-empty email, basic email format (`@` and `.` placement), and non-empty password.
   - `Register.jsx` checks required Full Name, valid email format, password length (at least 6 characters), and matching Confirm Password.
   - `HabitForm.jsx` prevents adding empty or whitespace-only habit titles.

---

## Documentation of Every File and Function

### `src/main.jsx`
- Renders `<App />` inside `<React.StrictMode>` into the `<div id="root">` element in `index.html`, and imports `src/index.css`.

### `src/data/sampleHabits.js`
- Exports an empty array `[]` so no preloaded or sample habits are loaded when the app starts. All habits are created manually by the user.

### `src/App.jsx`
- `App()`: Root component managing `user`, `currentPage`, and `habits` (initialized to `[]`) state.
- `handleLogin(userData)`: Saves `{ name, email }` to `user` state and switches `currentPage` to `"dashboard"`.
- `handleRegister(userData)`: Saves `{ name, email }` to `user` state and switches `currentPage` to `"dashboard"`.
- `handleLogout()`: Resets `user` to `null` and returns `currentPage` to `"login"`.
- `handleNavigate(page)`: Updates `currentPage` to switch between `"dashboard"`, `"habits"`, and `"add-habit"` (or `"login"` and `"register"` when signed out).
- `handleAddHabit(title, description)`: Creates a new habit object with `id: Date.now()`, `completed: false`, appends it to `habits` using `.concat()`, and switches `currentPage` to `"habits"`.
- `handleToggleHabit(habitId)`: Uses `.map()` to toggle `completed` (`true` to `false` or `false` to `true`) for the matching `habitId`.
- `handleDeleteHabit(habitId)`: Uses `.filter()` to remove the habit with the matching `habitId` from `habits`.

### `src/components/AuthForm.jsx`
- `AuthForm(props)`: Reusable form UI for Login and Register modes. Manages controlled inputs (`name`, `email`, `password`, `confirmPassword`) and password visibility toggles (`showPassword`, `showConfirmPassword`), and runs `handleFormSubmit(event)` on submit without storing or displaying passwords back to the user.

### `src/pages/Login.jsx`
- `isValidEmail(email)`: Checks that the trimmed email contains `@` and `.` in valid positions.
- `getUserNameFromEmail(email)`: Extracts and capitalizes the part before `@` for the welcome greeting (with `"User"` fallback).
- `Login({ onLogin, onSwitchToRegister })`: Holds `errorMessage` state and validates email and non-empty password in `handleLoginSubmit(formData)` before calling `onLogin({ name, email })`.

### `src/pages/Register.jsx`
- `isValidEmail(email)`: Checks basic email format.
- `Register({ onRegister, onSwitchToLogin })`: Holds `errorMessage` state and validates Full Name, valid email, password (minimum 6 characters), and matching Confirm Password in `handleRegisterSubmit(formData)` before calling `onRegister({ name, email })`.

### `src/components/Navbar.jsx`
- `Navbar({ currentPage, onNavigate, onLogout })`: Left sidebar navigation displaying the `"Habit Tracker"` header, `Dashboard`, `Habits`, and `+ Add Habit` navigation buttons, plus the `Logout` button at the bottom.

### `src/pages/Dashboard.jsx`
- `Dashboard({ userName, habits, onNavigate })`: Displays the personalized welcome greeting, three summary cards (`Total Habits`, `Completed`, `Remaining`), a daily progress bar with `"X / Y (Z%)"`, and action buttons (`Manage Habits` and `+ Add Habit`).

### `src/pages/Habits.jsx`
- `Habits({ habits, onNavigate, onToggleHabit, onDeleteHabit })`: Calculates `totalCount` and `completedCount` for the progress box, provides the `+ Add Habit` button to open the Add Habit page, and renders `HabitList` to display and manage habits.

### `src/components/HabitForm.jsx`
- `HabitForm({ onAddHabit, onCancel })`: Renders the Add New Habit page with back navigation, `Habit Title *`, `Description (Optional)`, `Cancel` button, and `Add Habit` submit button. Manages `title`, `description`, and `errorMessage` state and prevents empty or whitespace-only titles.

### `src/components/HabitList.jsx`
- `HabitList({ habits, onToggleHabit, onDeleteHabit })`: Displays `"No habits yet. Add your first habit!"` when `habits.length === 0`, or maps over `habits` to render `HabitItem` components with `key={habit.id}`.

### `src/components/HabitItem.jsx`
- `HabitItem({ habit, onToggleHabit, onDeleteHabit })`: Displays the habit title, optional description, completion status badge (`Completed` or `Pending`), a checkbox and `Complete`/`Undo` button calling `onToggleHabit(habit.id)`, and a `Delete` button calling `onDeleteHabit(habit.id)`.

---

## Feature Walkthrough (Step by Step)

1. **Login & Registration (Demo Mode)**
   - Open the app to see the **Login** screen (`Login.jsx` + `AuthForm.jsx`).
   - Click **Register** to switch to the **Register** screen (`Register.jsx`), or enter any valid email and non-empty password on Login and click **Login**.
   - On submit, validation runs on the frontend. If valid, `App.jsx` sets `user` state (`{ name, email }`) without saving any password and opens the **Dashboard**.

2. **Dashboard Summary**
   - `Dashboard.jsx` greets the user by name and computes `totalHabits`, `completedHabits`, `remainingHabits`, and `progressPercent` from the `habits` array (starting at `0 / 0 (0%)` with zero preloaded habits).
   - Click **Habits** or **+ Add Habit** in the left sidebar (`Navbar.jsx`) or the buttons on the Dashboard to open Habits or Add Habit.

3. **Adding a Habit & Input Validation**
   - Clicking **+ Add Habit** opens `HabitForm.jsx`, which takes a Habit Title and optional Description.
   - Submitting blank or spaces-only text shows `"Please enter a habit name."` and does not add a habit.
   - Submitting a valid title calls `handleAddHabit` in `App.jsx`, adds the habit to `habits`, clears the inputs, navigates to the Habits list, and immediately updates progress counts.

4. **Marking Completed & Undoing Completion**
   - Clicking the checkbox or **Complete** button on a habit calls `handleToggleHabit(habit.id)` in `App.jsx`.
   - The habit's status changes between `Pending` and `Completed`, the button switches between `Complete` and `Undo`, and Dashboard/Habits progress counts update immediately.

5. **Deleting Habits & Empty State**
   - Clicking **Delete** calls `handleDeleteHabit(habit.id)` in `App.jsx`, removing that habit from `habits`.
   - If all habits are deleted, `HabitList.jsx` renders `"No habits yet. Add your first habit!"`.

6. **Logout**
   - Clicking **Logout** in `Navbar.jsx` calls `handleLogout()` in `App.jsx`, clearing `user` state and returning to the Login screen. Refreshing the browser page also resets React state back to Login.

---

## Setup and Run Instructions (Windows)

Open **Command Prompt (cmd)** or **PowerShell** in the `habit-tracker` project folder.

> **Note for PowerShell users:** If `npm` gives a script execution policy error (`npm.ps1 cannot be loaded`), use `npm.cmd` instead of `npm`, or run the commands in Command Prompt (`cmd`).

### 1. Check Node.js and npm versions
```bat
node -v
npm -v
```
*(In PowerShell if `.ps1` scripts are blocked, run `npm.cmd -v`.)*

### 2. Navigate to the project directory
```bat
cd "C:\Users\janvi\OneDrive\Desktop\full stack"
```

### 3. Install dependencies
```bat
npm install
```
*(PowerShell fallback: `npm.cmd install`)*

### 4. Start the Vite development server
```bat
npm run dev
```
*(PowerShell fallback: `npm.cmd run dev`)*

Open the local URL printed in the terminal (usually `http://localhost:5173`) in your browser.

### 5. Build for production (and optional preview)
```bat
npm run build
npm run preview
```
*(PowerShell fallback: `npm.cmd run build` and `npm.cmd run preview`)*

---

## Git & GitHub Submission Steps (Windows)

Before pushing, verify that `.gitignore` contains `node_modules/` and that `package.json`, `index.html`, `README.md`, and `src/` are present.

1. **Initialize Git (if not already initialized) and check status**
   ```bat
   git init
   git status
   ```
   Confirm `node_modules/` is **not** listed in `git status`.

2. **Stage and commit all project files**
   ```bat
   git add .
   git commit -m "Build Habit Tracker app with Vite and React"
   ```

3. **Connect to your public GitHub repository and push**
   Create a **Public** repository on GitHub (without initializing a duplicate README if pushing an existing local repo), then run:
   ```bat
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

4. **Verify on GitHub**
   Refresh your public repository page on GitHub and check that `index.html`, `package.json`, `.gitignore`, `README.md`, and `src/` are uploaded and `node_modules/` is excluded.
