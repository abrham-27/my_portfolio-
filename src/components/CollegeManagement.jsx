import React from "react";

function CollegeManagement() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">College Management System</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>College Management</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>
              An integrated college management system designed to streamline administrative processes for educational institutions. 
              Handles student admissions, course registration, academic records, and faculty management.
            </p>
            
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Student admission and registration</li>
              <li>Course scheduling and management</li>
              <li>Academic record tracking</li>
              <li>Faculty and staff management</li>
              <li>Grade management system</li>
              <li>Report generation</li>
                <li>payment integration</li>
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
            onClick={() => window.open('https://github.com/abrham-27/school-portal', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default CollegeManagement;
