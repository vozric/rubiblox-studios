import React from 'react';
import './About.css';
import logo from '../assets/logo.png';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">We are <span className="text-gradient">RubiBlox</span></h2>
            <p className="about-text">
              Founded on the principles of innovation and community, RubiBlox Studios is dedicated to pushing the boundaries of what's possible on the Roblox platform.
            </p>
            <p className="about-text">
              Our team of talented developers, designers, and visionaries work tirelessly to create engaging, dynamic, and visually stunning experiences that players will remember.
            </p>
            <div className="stats">
              <div className="stat-item glass">
                <span className="stat-number text-gradient">2026</span>
                <span className="stat-label">Established</span>
              </div>
              <div className="stat-item glass">
                <span className="stat-number text-gradient">1</span>
                <span className="stat-label">Active Project</span>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="visual-box glass">
              <img src={logo} alt="RubiBlox Studios Logo" style={{ maxWidth: '80%', maxHeight: '80%', objectFit: 'contain', zIndex: 10 }} />
            </div>
            <div className="glow-behind"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
