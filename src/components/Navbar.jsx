import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-title">
        <NavLink to="/" end className="nav-title-link">
          My Website
        </NavLink>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/program" className="nav-link">
            Programming Work
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/creative" className="nav-link">
            Creative Work
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;