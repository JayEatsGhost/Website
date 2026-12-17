import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-title">
        <a href="/" className="nav-link">
          My Website
        </a>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <a href="/" className="nav-link">
            Home
          </a>
        </li>
        <li className="nav-item">
          <a href="/about" className="nav-link">
            About
          </a>
        </li>
        <li className="nav-item">
          <a href="/contact" className="nav-link">
            Contact
          </a>
        </li>
        <li className="nav-item">
          <a href="/programming" className="nav-link">
            Programming Work
          </a>
        </li>
        <li className="nav-item">
          <a href="/creative" className="nav-link">
            Creative Work
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;