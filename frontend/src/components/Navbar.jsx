import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header>
      <div className="logo">
        <Link to="/">TravelSystem</Link>
      </div>
      <nav>
        <Link to="/packages">Tour Packages</Link>
        {user ? (
          <>
            <Link to="/dashboard">My Itinerary</Link>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-login">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
