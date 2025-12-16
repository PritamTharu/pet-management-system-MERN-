import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="header-left" onClick={() => navigate("/dashboard")}>
        🐾 <span>Pet Adoption</span>
      </div>

      <div className="header-right">
        <div className="profile">
          <div className="avatar">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <span className="email">{user?.email}</span>
        </div>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
