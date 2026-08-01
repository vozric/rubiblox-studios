import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
      </div>
      <div className="container hero-container animate-fade-in">
        <h1 className="hero-title">
          Crafting <span className="text-gradient">Immersive</span> Roblox Experiences
        </h1>
        <p className="hero-subtitle">
          RubiBlox Studios is a premier game development collective building the next generation of games.
        </p>
        <div className="hero-actions">
          <a href="#games" className="btn btn-primary">Explore Our Games</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
