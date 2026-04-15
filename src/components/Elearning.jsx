import React from "react";

function Elearning() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">E-Learning System</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>E-Learning</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>
              A comprehensive e-learning platform designed to provide seamless online education experience. 
              This system features course management, progress tracking, user authentication, and interactive learning modules.
            </p>
            
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Course creation and management</li>
              <li>Student progress tracking</li>
              <li>Interactive quizzes and assignments</li>
              <li>User role management (Admin, Instructor, Student)</li>
              <li>Real-time notifications</li>
            </ul>
            
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Spring Boot</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">XAMP server </span>
           
            </div>
          </div>
        </div>
        <div className="project-actions">
          <button className="btn btn-primary">View Live Demo</button>
          <button 
            className="btn btn-secondary"
            onClick={() => window.open('https://github.com/abrham-27/E_learning', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default Elearning;
