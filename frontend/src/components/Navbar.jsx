import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <div className="logo-mark">U</div>
          <div className="logo-wordmark">
            UGAC
            <span className="sub">Course Portal</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link to="/" className={`nav-link ${isActive("/") ? "is-active" : ""}`}>
            Home
          </Link>
          <Link to="/courses" className={`nav-link ${isActive("/courses") ? "is-active" : ""}`}>
            Courses
          </Link>
          {user?.isAdmin && (
            <Link to="/admin" className={`nav-link ${isActive("/admin") ? "is-active" : ""}`}>
              Admin Panel
            </Link>
          )}
        </nav>

        <div className="nav-user" ref={menuRef}>
          <div className="avatar" onClick={() => setMenuOpen(!menuOpen)}>
            {initial}
            {menuOpen && (
              <div className="menu is-open" onClick={(e) => e.stopPropagation()}>
                <div className="menu-header">
                  <div className="who">{user?.name}</div>
                  <div className="role">{user?.isAdmin ? "Administrator" : "Student"}</div>
                </div>
                <button className="menu-item" onClick={handleLogout}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;