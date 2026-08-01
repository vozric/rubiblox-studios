import React from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <div className="nav-brand" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="RubiBlox" style={{ height: '40px', objectFit: 'contain' }} />
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#games">Games</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <a href="#contact" className="btn btn-outline nav-btn">Contact Us</a>
      </div>
    </nav>
  );
};

export default Navbar;
