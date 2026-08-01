import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="text-gradient" style={{ margin: 0, fontSize: '2rem' }}>RubiBlox</h2>
            <p className="footer-desc">
              Crafting premium Roblox experiences. Join our community and be part of the journey.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h3>Navigation</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#games">Games</a></li>
                <li><a href="#about">About</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h3>Socials</h3>
              <ul>
                <li><a href="https://discord.com/users/1355857057873531021" target="_blank" rel="noopener noreferrer">Discord</a></li>
                <li><a href="https://www.roblox.com/communities/151574227/RubiBlox-Studios" target="_blank" rel="noopener noreferrer">Roblox Group</a></li>
                <li><a href="https://x.com/CreatorMewRBLX" target="_blank" rel="noopener noreferrer">Twitter / X</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} RubiBlox Studios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
