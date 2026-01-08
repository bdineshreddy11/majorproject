import { Link } from "react-router-dom";
//import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="logo-symbol">🩸</span>
        <span className="logo-text">HemoVisionit  </span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/upload">Image Analysis</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
}
