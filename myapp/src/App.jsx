import React, { useState, useEffect } from "react";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Start with login page by default
  const [page, setPage] = useState("login");

  /* 🔥 GLOBAL CURRENCY */
  const [currency, setCurrency] = useState(
    localStorage.getItem("currency") || "USD"
  );

  /* LOAD THEME */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark");
    }
  }, []);

  /* 🔥 LOAD LOGIN STATUS + LAST PAGE */
 useEffect(() => {
  const savedLogin = JSON.parse(sessionStorage.getItem("isLoggedIn"));

  if (savedLogin) {
    setIsLoggedIn(true);
    setPage("dashboard"); // ✅ Force dashboard instead of last page
  } else {
    setPage("login");
  }
}, []);

  /* SAVE LOGIN STATUS */
  useEffect(() => {
    sessionStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  /* SAVE CURRENCY */
  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  let content;

  if (isLoggedIn) {
    content = (
      <Dashboard
        setIsLoggedIn={setIsLoggedIn}
        page={page}
        setPage={setPage}
        currency={currency}
        setCurrency={setCurrency}
      />
    );
  } else if (page === "login") {
    content = <Login setIsLoggedIn={setIsLoggedIn} setPage={setPage} />;
  } else {
    content = <Signup setIsLoggedIn={setIsLoggedIn} setPage={setPage} />;
  }

  return <div className="app-container">{content}</div>;
}

export default App;