import React from 'react';
import './Games.css';

const Games = () => {
  return (
    <section id="games" className="games-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our <span className="text-gradient">Projects</span></h2>
          <p className="section-subtitle">Discover the worlds we're building.</p>
        </div>
        
        <div className="games-grid">
          {/* UFG Game Card */}
          <div className="game-card glass">
            <div className="game-image-placeholder">
              <div className="pulse-circle"></div>
              <span>UFG - In Development</span>
            </div>
            <div className="game-content">
              <h3 className="game-title">UFG</h3>
              <p className="game-desc">
                Our highly anticipated upcoming title. Prepare for an immersive experience that redefines the genre. 
                Currently in active development.
              </p>
              <div className="game-tags">
                <span className="tag">Action</span>
                <span className="tag">Multiplayer</span>
                <span className="tag active-dev">In Development</span>
              </div>
              <button className="btn btn-outline" disabled style={{width: '100%', marginTop: '1rem', cursor: 'not-allowed', opacity: 0.5}}>Learn More (Unavailable)</button>
            </div>
          </div>
          
          {/* Future Project Card */}
          <div className="game-card glass" style={{ opacity: 0.6 }}>
            <div className="game-image-placeholder" style={{ background: '#111' }}>
              <span>Classified</span>
            </div>
            <div className="game-content">
              <h3 className="game-title">?</h3>
              <p className="game-desc">
                A secret project currently in the conceptual phase. Stay tuned for more updates.
              </p>
              <div className="game-tags">
                <span className="tag">Mystery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Games;
