import React from "react";

function ParkingSystem() {
  return (
    <section className="project-detail">
      <div className="project-container">
        <h1 className="project-title">Smart Parking System</h1>
        <div className="project-content">
          <div className="project-image">
            <div className="image-placeholder">
              <h3>Smart Parking</h3>
            </div>
          </div>
          <div className="project-info">
            <h2>Project Overview</h2>
            <p>
              An IoT-based parking management system featuring real-time monitoring, automated billing, 
              and smart space allocation. Uses Arduino sensors and MQTT protocol for seamless data communication.
            </p>
            
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>Real-time parking space monitoring</li>
              <li>Automated billing and payment processing</li>
              <li>Mobile app for user convenience</li>
              <li>Admin dashboard for management</li>
              <li>IoT sensor integration</li>
            </ul>
            
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Arduino</span>
              <span className="tech-tag">MQTT</span>
              <span className="tech-tag">Node.js</span>
            </div>
          </div>
        </div>
        <div className="project-actions">
          <button className="btn btn-primary">View Live Demo</button>
          <button 
            className="btn btn-secondary"
            onClick={() => window.open('https://github.com/abrham-27/smart-parking-system', '_blank')}
          >
            View Source Code
          </button>
        </div>
      </div>
    </section>
  );
}

export default ParkingSystem;
