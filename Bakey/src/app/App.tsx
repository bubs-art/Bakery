// Kitchen Command Center - Main App Component
// A hands-free friendly app for managing cake orders, deadlines, and payments
import React, { useState, useEffect } from "react";
import { LoginPage } from "./components/LoginPage";
import { SignUpPage } from "./components/SignUpPage";
import { Dashboard } from "./components/Dashboard";
import { Language, User } from "./types/order";
import { sampleOrders } from "./utils/sampleData";

type AuthView = "login" | "signup";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState<AuthView>("login");
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>("en");

  // Check if user is already logged in (using localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem("kcc_user");
    const savedLanguage = localStorage.getItem("kcc_language");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }

    if (savedLanguage) {
      setLanguage(savedLanguage as Language);
    }
  }, []);

  const handleLogin = (
    email: string,
    password: string,
    selectedLanguage: Language,
  ): boolean => {
    // Get all registered users
    const users: User[] = JSON.parse(
      localStorage.getItem("kcc_users") || "[]",
    );

    // Find user with matching email and password
    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );

    if (foundUser) {
      const loginUser: User = {
        email: foundUser.email,
        name: foundUser.name,
        firstName: foundUser.firstName,
        lastName: foundUser.lastName,
      };

      setUser(loginUser);
      setLanguage(selectedLanguage);
      setIsLoggedIn(true);

      // Save to localStorage
      localStorage.setItem(
        "kcc_user",
        JSON.stringify(loginUser),
      );
      localStorage.setItem("kcc_language", selectedLanguage);

      return true;
    }

    return false;
  };

  const handleSignUp = (
    newUser: User,
    selectedLanguage: Language,
  ) => {
    // Get existing users
    const users: User[] = JSON.parse(
      localStorage.getItem("kcc_users") || "[]",
    );

    // Add new user
    users.push(newUser);
    localStorage.setItem("kcc_users", JSON.stringify(users));

    // Auto login after signup
    const loginUser: User = {
      email: newUser.email,
      name: newUser.name,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
    };

    setUser(loginUser);
    setLanguage(selectedLanguage);
    setIsLoggedIn(true);

    // Save to localStorage
    localStorage.setItem("kcc_user", JSON.stringify(loginUser));
    localStorage.setItem("kcc_language", selectedLanguage);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setAuthView("login");
    localStorage.removeItem("kcc_user");
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem("kcc_language", newLanguage);
  };

  if (!isLoggedIn) {
    if (authView === "signup") {
      return (
        <SignUpPage
          onSignUp={handleSignUp}
          onBackToLogin={() => setAuthView("login")}
          language={language}
        />
      );
    }

    return (
      <LoginPage
        onLogin={handleLogin}
        onSignUpClick={() => setAuthView("signup")}
        language={language}
        onLanguageChange={handleLanguageChange}
      />
    );
  }

  return (
    <Dashboard
      initialOrders={sampleOrders}
      language={language}
      onLanguageChange={handleLanguageChange}
      onLogout={handleLogout}
    />
  );
}