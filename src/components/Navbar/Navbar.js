import React from "react";
import "./Navbar.scss";
import logo from "./../../assets/logo.jpeg";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navbarItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Single Service", path: "/singleservice" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="main-nav">
      <div className="container">
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            {/* Logo */}
            <Link className="navbar-brand d-flex align-items-center" to="/">
              <img
                src={logo}
                alt="Pearlline Smile Makeover Dental Studio"
                style={{
                  maxHeight: "52px",
                  width: "auto",
                  maxWidth: "210px",
                  objectFit: "contain",
                }}
              />
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent">
              {/* Navbar Link */}
              <ul className="navbar-nav m-auto mb-2 mb-lg-0">
                {navbarItems.map((navSingle) => (
                  <li className="nav-item" key={navSingle.path}>
                    <Link className="nav-link" to={navSingle.path}>
                      {navSingle.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Navbar Button */}
              <div className="theme-btn">
                <Link to="/contact">Book appointment</Link>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
