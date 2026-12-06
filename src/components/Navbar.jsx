import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // user object se naam nikalna (jo field ho wo utha lega)
  const displayName =
    user?.name || user?.username || user?.fullName || user?.email || "";
  const initial = displayName.charAt(0).toUpperCase();

  // bahar click karne par dropdown band
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (logout) logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">

      <img
  src="/logo.webp"
  alt="Maleeha Clinic"
  width="150"
  height="60"
  fetchPriority="high"
/>

      <div className="nav-links">
        <NavLink to="/">HOME</NavLink>
        <NavLink to="/about">ABOUT</NavLink>
        <NavLink to="/doctors">DOCTORS</NavLink>
        <NavLink to="/services">SERVICES</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>
      </div>

      <div className="nav-auth">
        {user ? (
          <div className="user-menu" ref={menuRef}>
            <button
              className="user-avatar"
              onClick={() => setOpen((prev) => !prev)}
              title={displayName}
            >
              {initial}
            </button>

            {open && (
              <div className="user-dropdown">
                <p className="user-dropdown-name">{displayName}</p>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="/login" className="login-btn">
            LOGIN
          </NavLink>
        )}
      </div>

    </nav>
  );
}

export default Navbar;