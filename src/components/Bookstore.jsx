import React from "react";

function Bookstore() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">Bookstore Management System</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>Bookstore</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>
              A complete bookstore management solution that handles inventory, sales, customer management, 
              and order processing. This system provides real-time stock tracking and automated reporting.
            </p>
            
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Inventory management system</li>
              <li>Sales and order processing</li>
              <li>Customer relationship management</li>
              <li>Automated stock alerts</li>
              <li>Sales analytics and reporting</li>
              <li>Admin dashboard</li>
            </ul>
            
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">php</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">XAMP server </span>
              <span className="tech-tag">Stripe API</span>
            </div>
          </div>
        </div>
        <div className="project-actions">
          <button className="btn btn-primary">View Live Demo</button>
          <button 
            className="btn btn-secondary"
            onClick={() => window.open('https://github.com/abrham-27/omega-bookstore', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default Bookstore;
