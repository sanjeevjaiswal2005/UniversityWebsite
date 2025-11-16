import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../assets/styles/components/header.css";
import { FaBars, FaTimes, FaSearch, FaUser } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="modern-header">
      {/* Top Utility Bar */}
      <div className="utility-bar">
        <div className="container">
          <div className="utility-links">
            <a href="#">
              <FaSearch className="icon" /> Search
            </a>
            <a href="#">
              <FaUser className="icon" /> Portal Login
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <span className="logo-text">HYPER CLOUD</span>
              <span className="logo-subtext">UNIVERSITY</span>
            </div>

            <nav className={`desktop-nav ${isMenuOpen ? "mobile-open" : ""}`}>
              <ul className="nav-menu">
                <li>
                  <Link
                    to="/"
                    className={location.pathname === "/" ? "active" : ""}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className={location.pathname === "/about" ? "active" : ""}
                  >
                    About
                  </Link>
                </li>
                {/* <li className="dropdown">
                  <a href="#">
                    Academics <span className="dropdown-arrow">▼</span>
                  </a>
                  <div className="dropdown-menu">
                    <Link to="/schools">Schools</Link>
                    <Link to="/programs">Programs</Link>
                    <Link to="/courses">Courses</Link>
                  </div>
                </li> */}
                <li>
                  {/* <Link to="/admissions">Admissions</Link> */}

                  <Link
                    to="/admission"
                    className={
                      location.pathname === "/admission" ? "active" : ""
                    }
                  >
                    Admission
                  </Link>
                </li>
                {/* <li>
                  <Link to="/research">Research</Link>
                </li> */}

                {/* <li>
                  <Link to="/campus-life">Campus Life</Link>
                </li> */}

                <li>
                  <Link
                    to="/campus-life"
                    className={
                      location.pathname === "/campus-life" ? "active" : ""
                    }
                  >
                    Campus Life
                  </Link>
                </li>
                {/* <li>
                  <Link to="/placements">Placements</Link>
                </li> */}
              </ul>
            </nav>

            <button
              className="mobile-menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
