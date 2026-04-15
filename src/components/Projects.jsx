import React from "react";

function Projects({ setCurrentPage }) {
  return (
    <section className="projects">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-grid">
        <div onClick={() => setCurrentPage('e-learning')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C9.25 3.25 7.5 3.25 3 7v13c0 1.25 1.75 3.25 3.25 3.25z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">E-Learning System</h3>
              <p className="project-description">Comprehensive e-learning platform with course management, progress tracking, and user analytics.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Spring Boot</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </div>
          </div>
        </div>

        <div onClick={() => setCurrentPage('bookstore')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C9.25 3.25 7.5 3.25 3 7v13c0 1.25 1.75 3.25 3.25 3.25z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">Bookstore Management</h3>
              <p className="project-description">Complete inventory management system with sales tracking and customer relationship management.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">PHP</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </div>
          </div>
        </div>

        <div onClick={() => setCurrentPage('college-management')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C9.25 3.25 7.5 3.25 3 7v13c0 1.25 1.75 3.25 3.25 3.25z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">College Management System</h3>
              <p className="project-description">Integrated system for student admissions, course registration, and academic record management.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Laravel</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </div>
          </div>
        </div>

        <div onClick={() => setCurrentPage('grade12-guide')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C9.25 3.25 7.5 3.25 3 7v13c0 1.25 1.75 3.25 3.25 3.25z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">Grade 12 Entrance Guide</h3>
              <p className="project-description">Educational platform with study materials and university entrance preparation tools.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">php</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add more projects */}
        <div onClick={() => setCurrentPage('parking-system')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">Smart Parking System</h3>
              <p className="project-description">IoT-based parking management with real-time monitoring and automated billing.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Arduino</span>
                <span className="tech-badge">MQTT</span>
              </div>
            </div>
          </div>
        </div>

        <div onClick={() => setCurrentPage('admin-dashboard')} className="project-card-link">
          <div className="project-card">
            <div className="project-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-1.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 001.066-2.572c1.756-.426 1.756-2.924 0-3.35a1.724 1.724 0 00-1.066 2.573c-.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572-1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 001.066-2.572c1.756-.426 1.756-2.924 0-3.35z" />
              </svg>
            </div>
            <div className="project-content">
              <h3 className="project-title">Hospital and medical College Management System</h3>
              <p className="project-description">A comprehensive management system for hospitals and medical colleges with features for patient records, staff management, and resource allocation and acadamicse managment</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Laravel</span>
                <span className="tech-badge">MySQL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;