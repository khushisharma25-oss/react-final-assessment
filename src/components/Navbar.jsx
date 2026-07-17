import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        ₿ <span>CryptoTrack</span>
      </div>

      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>

        <NavLink to="/portfolio">Portfolio</NavLink>
      </div>

    </nav>
  );
}

export default Navbar;