import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="site-header">
      <nav className="nav-bar">
        <div className="nav-left">
          <Link to="/" className="brand">
            Logo
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/about" className="nav-link">
              About
            </Link>
            <Link to="/features" className="nav-link">
              Features
            </Link>
            <Link to="/more" className="nav-link nav-link-more">
              More
            </Link>
          </div>
        </div>
        <div className="nav-actions">
          <button className="btn ghost">Sign in</button>
          <button className="btn primary">Start a campaign</button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
