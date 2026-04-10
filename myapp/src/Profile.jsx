import React, { useState, useEffect, useMemo } from "react";

function Profile({ subscriptions = [], currency = "$" }) {

  const [name, setName] = useState("User");
  const [email, setEmail] = useState("saran252006@gmail.com");
  const [avatar, setAvatar] = useState("https://static.vecteezy.com/system/resources/previews/059/446/444/non_2x/professional-businessman-silhouette-illustration-for-corporate-use-vector.jpg");
  const [editing, setEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState(""); // 🔥 NEW

  useEffect(() => {
    const savedName = localStorage.getItem("profileName");
    const savedAvatar = localStorage.getItem("profileAvatar");
    const savedEmail = localStorage.getItem("profileEmail");
    const savedTheme = localStorage.getItem("theme");

    if (savedName) setName(savedName);
    if (savedAvatar) setAvatar(savedAvatar);
    if (savedEmail) setEmail(savedEmail);

    if (savedTheme === "dark") {
      document.body.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  /* 🔥 Optimized total */
  const totalSpent = useMemo(() => {
    return subscriptions.reduce(
      (sum, sub) => sum + Number(sub.price),
      0
    );
  }, [subscriptions]);

  const saveProfile = () => {

    setError("");

    if (name.trim() === "") {
      setError("Name cannot be empty");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Enter a valid email");
      return;
    }

    localStorage.setItem("profileName", name);
    localStorage.setItem("profileAvatar", avatar);
    localStorage.setItem("profileEmail", email);

    window.dispatchEvent(new Event("profileUpdated"));

    setEditing(false);
  };

  /* 🌙 DARK MODE */
  const toggleTheme = () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    setDarkMode(isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-header">

          <img
            className="profile-avatar"
            src={avatar || "https://via.placeholder.com/100"}
            alt="avatar"
          />

          {editing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="edit-input"
            />
          ) : (
            <h2>👤 {name}</h2>
          )}

          {/* 🔥 EMAIL */}
          {editing ? (
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="edit-input"
            />
          ) : (
            <p className="profile-email">📧 {email}</p>
          )}

          {/* 🔥 ERROR MESSAGE */}
          {error && <p className="error-text">{error}</p>}

        </div>

        {/* 📊 STATS */}
        <div className="profile-stats">

          <div className="stat-box">
            <h3>📦 {subscriptions.length}</h3>
            <p>Active Subscriptions</p>
          </div>

          <div className="stat-box">
            <h3>💳 {currency}{totalSpent}</h3>
            <p>Monthly Spend</p>
          </div>

        </div>

        {/* ✏️ EDIT AVATAR */}
        {editing && (
          <div className="edit-section">
            <input
              type="text"
              placeholder="Avatar URL"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              className="edit-input"
            />
          </div>
        )}

        <div className="profile-actions">

          {/* 🌙 THEME */}
          <div className="theme-toggle">
            <span>🌞</span>

            <label className="switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={toggleTheme}
              />
              <span className="slider"></span>
            </label>

            <span>🌙</span>
          </div>

          {/* ✏️ BUTTON */}
          {editing ? (
            <button onClick={saveProfile}>
              Save Profile
            </button>
          ) : (
            <button onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

export default Profile;