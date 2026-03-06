import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";

function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  if (!token) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        TaxMate
      </Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Tax Calculator
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/history">
              Saved Calculations
            </Link>
          </li>
        </ul>

        <div className="d-flex align-items-center text-white">
          <FaUserCircle size={22} className="me-2" />

          <button
            className="btn btn-outline-light btn-sm d-flex align-items-center"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;