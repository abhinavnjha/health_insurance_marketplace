import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ADMIN_URL =
  (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api").replace(/\/api\/?$/, "") + "/admin/";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          🛡️ Insure<span>Compare</span>
        </Link>
        <nav className="nav-links">
          <Link to="/plans">Compare Plans</Link>
          <Link to="/companies">Companies</Link>
          {user?.role === "customer" && <Link to="/dashboard">My Policies</Link>}
          {user?.role === "agent" && <Link to="/agent">Agent Dashboard</Link>}
          {(user?.role === "admin" || user?.is_staff) && (
            <a href={ADMIN_URL} target="_blank" rel="noreferrer">
              Admin Panel
            </a>
          )}
        </nav>
        <div className="nav-auth">
          {user ? (
            <>
              <span className="hello">Hi, {user.username}</span>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary" to="/register">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}