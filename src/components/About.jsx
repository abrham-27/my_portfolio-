import React from "react";

function About() {
  return (
    <section className="about">
      <h2 className="about-title">About me</h2>
      
      <div className="about-content">
        <div className="about-text">
          <h3 className="about-subtitle">I'm Abrham Tesfa</h3>
          <p className="about-description">
            I am a Computer Engineering student passionate about building systems
            like online bookstores, parking management systems, and admin dashboards.
            I love creating innovative solutions and turning complex problems into 
            simple, beautiful designs.
          </p>
          <p className="about-description">
            When I'm not coding, you'll find me exploring new technologies, 
            contributing to open-source projects, or learning about the latest trends 
            in web development.
          </p>
        </div>
        
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">90%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4+</div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;