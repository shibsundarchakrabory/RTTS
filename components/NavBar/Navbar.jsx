import React, { useState } from "react";
import "./Navbar.css";
import ThemeToggle from "../Theme/ThemeToggle";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
  const [isOutside, setIsOutside] = useState(false);

  return (
    <>
      <div className="navBody">
        <div className="logo">MyApp</div>
        <nav className="navbar">
          <Link className="link" to="/">Home</Link>
          <Link className="link" to="/theTool">The Tool</Link>
          <Link className="link" to="/about">About</Link>
        </nav>
        <ThemeToggle />
        <div>
          <button className="nav" onClick={() => setIsOutside(!isOutside)}>
            <GiHamburgerMenu className="HamburgerMenu" />
          </button>
        </div>
      </div>

      <nav className={`navbarRisponsive ${isOutside ? "outside" : ""}`}>
        <Link className="link" to="/">Home</Link>
        <Link className="link" to="/theTool">The Tool</Link>
        <Link className="link" to="/about">About</Link>
      </nav>
    </>
  );
}

export default Navbar;
