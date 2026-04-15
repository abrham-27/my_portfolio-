import React from "react";

function AdminDashboard() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">hospital and medical college management system</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>hospital and medical college management system</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>a comprehensive website for managing hospital and medical college operations</p>
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Integrated hospital and medical college management</li>
              <li>acadamics managment </li>
              <li>latest functionality </li>
              <li>specialized features for hospital management</li>
              <li>health tips functionality </li>
              <li>resource allocation and scheduling</li>
              <li>patient record management</li>
              <li>staff management</li>
              <li>analytics and reporting</li>

            </ul>
            
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">laravel</span>
              <span className="tech-tag">mysql</span>
              <span className="tech-tag">XAMP server </span>
            </div>
          </div>
        </div>
        <div className="project-actions">
          <button className="btn btn-primary">View Live Demo</button>
          <button 
            className="btn btn-secondary"
            onClick={() => window.open('https://github.com/abrham-27/st_paul-s_medical_collage', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
