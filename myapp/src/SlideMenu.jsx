import React, { useEffect } from "react";

function SlideMenu({ open, setPage, closeMenu, setIsLoggedIn }) {

  /* 🔥 Prevent background scroll when menu open */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  /* 🔥 Handle logout */
  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("isLoggedIn"); // ✅ FIXED
    localStorage.removeItem("currentPage");
  };

  /* 🔥 Close when clicking outside */
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("menu-overlay")) {
      closeMenu();
    }
  };

  return (

    <div
      className={`menu-overlay ${open ? "show" : ""}`}
      onClick={handleOverlayClick}
    >

      <div className={`slide-menu ${open ? "open" : ""}`}>

        <h2 className="menu-logo">🚀 SubTracker</h2>

        <ul>

          <li onClick={()=>{setPage("dashboard");closeMenu();}}>
            📊 Dashboard
          </li>

          <li onClick={()=>{setPage("subscriptions");closeMenu();}}>
            📦 Subscriptions
          </li>

          <li onClick={()=>{setPage("payments");closeMenu();}}>
            💳 Payments
          </li>

          <li onClick={()=>{setPage("profile");closeMenu();}}>
            👤 Profile
          </li>

          <li onClick={handleLogout}>
            🚪 Logout
          </li>

        </ul>

      </div>

    </div>

  )

}

export default SlideMenu;