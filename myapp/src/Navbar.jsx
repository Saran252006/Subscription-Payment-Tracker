import React, { useState, useEffect } from "react";

function Navbar({ page, setPage, setIsLoggedIn, setSearchTerm, subscriptions, currency, setCurrency }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [avatar, setAvatar] = useState("");

  /* 🔥 Load avatar */
  useEffect(() => {

    const loadAvatar = () => {
      const image = localStorage.getItem("profileAvatar");
      if (image) setAvatar(image);
    };

    loadAvatar();

    window.addEventListener("profileUpdated", loadAvatar);

    return () => {
      window.removeEventListener("profileUpdated", loadAvatar);
    };

  }, []);

  /* 🔥 Navigation */
  const handleNavigation = (page) => {
    setPage(page);
    setMenuOpen(false);
  };

  /* 🔔 Notifications */
  useEffect(() => {

    const today = new Date();
    today.setHours(0,0,0,0);

    const upcoming = subscriptions.filter(sub => {

      if (!sub.date) return false;

      const renewDate = new Date(sub.date);
      renewDate.setHours(0,0,0,0);

      const diffTime = renewDate - today;
      const diffDays = Math.ceil(diffTime / (1000*60*60*24));

      return diffDays >= 0 && diffDays <= 3;

    });

    setAlerts(upcoming);

    let timeoutIds = [];

    upcoming.forEach((sub, index) => {

      const id = setTimeout(() => {

        const today = new Date();
        const renewDate = new Date(sub.date);

        const diff = Math.ceil(
          (renewDate - today)/(1000*60*60*24)
        );

        setPopupMessage(`${sub.name} renews in ${diff} day(s)`);
        setShowPopup(true);

        setTimeout(() => {
          setShowPopup(false);
        }, 3000);

      }, index * 3500);

      timeoutIds.push(id);
    });

    return () => {
      timeoutIds.forEach(id => clearTimeout(id));
    };

  }, [subscriptions]);

  return (

    <div className="navbar">

      {/* 🔔 Popup */}
      {showPopup && (
        <div className="top-notification">
          🔔 {popupMessage}
        </div>
      )}

      {/* 🍔 Menu */}
      <div className="menu-container">

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        {menuOpen && (
          <div className="menu-dropdown">

            <p onClick={() => handleNavigation("dashboard")}>📊 Dashboard</p>
            <p onClick={() => handleNavigation("subscriptions")}>📦 Subscriptions</p>
            <p onClick={() => handleNavigation("payments")}>💳 Payments</p>
            <p onClick={() => handleNavigation("profile")}>👤 My Profile</p>

            {/* 🔥 FIXED LOGOUT */}
            <p onClick={() => {
  setIsLoggedIn(false);
  sessionStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentPage"); // optional cleanup
}}>
              🚪 Logout
            </p>

          </div>
        )}

      </div>

      {/* 🔍 Search */}
      {page === "subscriptions" && (
  <input
    type="text"
    placeholder="Search subscriptions..."
    className="search-input"
    onChange={(e) => setSearchTerm(e.target.value)}
  />
)}

      <div className="nav-right">

        {/* 💱 Currency */}
        <select
          className="currency-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">$</option>
          <option value="INR">₹</option>
          <option value="EUR">€</option>
        </select>

        {/* 🔔 Notifications */}
        <div className="notification-container">

          <span
            className="bell"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔 {alerts.length > 0 && <span className="notif-badge">{alerts.length}</span>}
          </span>

          {showNotifications && (
            <div className="notification-dropdown">

              <h4>Upcoming Renewals</h4>

              {alerts.length === 0 && (
                <p>No upcoming renewals</p>
              )}

              {alerts.map((sub) => {

                const today = new Date();
                const renewDate = new Date(sub.date);

                const diff = Math.ceil(
                  (renewDate - today)/(1000*60*60*24)
                );

                return (
                  <p key={sub.id}>
                    {sub.name} renews in {diff} day(s)
                  </p>
                );

              })}

            </div>
          )}

        </div>

        {/* 👤 Avatar */}
        <img
          className="nav-avatar"
          src={avatar || "https://via.placeholder.com/40"}
          alt="avatar"
          onClick={() => setPage("profile")}
        />

      </div>

    </div>
  );
}

export default Navbar;