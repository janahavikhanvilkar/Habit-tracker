import React, { useState } from "react";

function AuthForm({
  mode,
  subtitle,
  buttonText,
  errorMessage,
  onSubmit,
  footerText,
  footerButtonText,
  onSwitchMode,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleFormSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
    });
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-box">✓</div>
          <h1 className="auth-title">Habit Tracker</h1>
          <p className="auth-subtitle">{subtitle}</p>
        </div>

        {errorMessage !== "" && (
          <p className="error-message">{errorMessage}</p>
        )}

        <form className="auth-form" onSubmit={handleFormSubmit} noValidate>
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label" htmlFor="full-name">
                Full Name
              </label>
              <input
                id="full-name"
                className="form-input"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={function (event) {
                  setName(event.target.value);
                }}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="form-input"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={function (event) {
                setEmail(event.target.value);
              }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <div className="password-input-row">
              <input
                id="password"
                className="form-input password-input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={function (event) {
                  setPassword(event.target.value);
                }}
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={function () {
                  setShowPassword(!showPassword);
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label" htmlFor="confirm-password">
                Confirm Password
              </label>
              <div className="password-input-row">
                <input
                  id="confirm-password"
                  className="form-input password-input"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={function (event) {
                    setConfirmPassword(event.target.value);
                  }}
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={function () {
                    setShowConfirmPassword(!showConfirmPassword);
                  }}
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
          )}

          <button type="submit" className="primary-btn full-width-btn">
            {buttonText}
          </button>
        </form>

        <div className="auth-footer">
          <span className="auth-footer-text">{footerText}</span>
          <button
            type="button"
            className="link-btn"
            onClick={onSwitchMode}
          >
            {footerButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
