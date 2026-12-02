import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="nav-container">

        <Link to="/" className="logo">
          MSH<span>.</span>
        </Link>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#experience">Experience</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>

      </div>
    </header>
  );
}

export default Header;