import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


const Navbar = () => {
  return (
    <header>
      <h1>My Portfolio</h1>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/portfolio">Portfolio</Link>
      </nav>
    </header>
  );
};

export default Navbar;
