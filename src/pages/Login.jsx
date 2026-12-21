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

function getUserNameFromEmail(email) {
  const partBeforeAt = email.trim().split("@")[0];
  if (partBeforeAt === "") {
    return "User";
  }
  return partBeforeAt.charAt(0).toUpperCase() + partBeforeAt.slice(1);
}

function Login({ onLogin, onSwitchToRegister }) {
  const [errorMessage, setErrorMessage] = useState("");

  function handleLoginSubmit(formData) {
    const cleanEmail = formData.email.trim();
    const cleanPassword = formData.password.trim();

    if (cleanEmail === "") {
      setErrorMessage("Please enter your email.");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (cleanPassword === "") {
      setErrorMessage("Please enter your password.");
      return;
    }

    setErrorMessage("");
    onLogin({
      name: getUserNameFromEmail(cleanEmail),
      email: cleanEmail,
    });
  }

  return (
    <AuthForm
      mode="login"
      subtitle="Sign in to continue your habit journey"
      buttonText="Login"
      errorMessage={errorMessage}
      onSubmit={handleLoginSubmit}
      footerText="Don't have an account?"
      footerButtonText="Register"
      onSwitchMode={onSwitchToRegister}
    />
  );
}

export default Login;
