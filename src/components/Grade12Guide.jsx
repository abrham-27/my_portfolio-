import React from "react";

function Grade12Guide() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">Grade 12 Entrance Guide</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>Grade 12 Guide</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>
              A comprehensive guide application for Grade 12 students preparing for university entrance examinations. 
              Provides study materials, practice tests, and guidance for various university programs.
            </p>
            
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Study material organization</li>
              <li>Practice test generation</li>
              <li>University program information</li>
              <li>Progress tracking dashboard</li>
              <li>Entrance requirement checker</li>
              <li>Study schedule planner</li>
            </ul>
            
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">php</span>
              <span className="tech-tag">mysql</span>
              <span className="tech-tag">XAMP server </span>
              
            </div>
          </div>
        </div>
        <div className="project-actions">
          <button className="btn btn-primary">View Live Demo</button>
          <button 
            className="btn btn-secondary"
            onClick={() => window.open('https://github.com/abrham-27/grade12-entrance-guide', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default Grade12Guide;
