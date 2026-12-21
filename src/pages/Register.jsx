import React, { useState } from "react";
import AuthForm from "../components/AuthForm";

function isValidEmail(email) {
  const cleanEmail = email.trim();
  const atPosition = cleanEmail.indexOf("@");
  const dotPosition = cleanEmail.lastIndexOf(".");

  if (atPosition < 1) {
    return false;
  }
  if (dotPosition <= atPosition + 1) {
    return false;
  }
  if (dotPosition >= cleanEmail.length - 1) {
    return false;
  }
  return true;
}

function Register({ onRegister, onSwitchToLogin }) {
  const [errorMessage, setErrorMessage] = useState("");

  function handleRegisterSubmit(formData) {
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPassword = formData.password.trim();
    const cleanConfirmPassword = formData.confirmPassword.trim();

    if (cleanName === "") {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (cleanEmail === "") {
      setErrorMessage("Please enter your email.");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (cleanPassword === "") {
      setErrorMessage("Please enter a password.");
      return;
    }

    if (cleanPassword.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (cleanConfirmPassword === "") {
      setErrorMessage("Please confirm your password.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setErrorMessage("");
    onRegister({
      name: cleanName,
      email: cleanEmail,
    });
  }

  return (
    <AuthForm
      mode="register"
      subtitle="Create a new account to get started"
      buttonText="Register"
      errorMessage={errorMessage}
      onSubmit={handleRegisterSubmit}
      footerText="Already have an account?"
      footerButtonText="Login"
      onSwitchMode={onSwitchToLogin}
    />
  );
}

export default Register;
