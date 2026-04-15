import React from "react";

function Services() {
  return (
    <section className="services">
      <div className="services-grid">
        <div className="service-card">
          <div className="service-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 className="service-title">Website Development</h3>
          <p className="service-description">
            Creating responsive and modern websites using the latest technologies and best practices.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="service-title">App Development</h3>
          <p className="service-description">
            Building mobile and desktop applications with intuitive user interfaces and robust functionality.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
          </div>
          <h3 className="service-title">Project Documentation preparation </h3>
          <p className="service-description">
            Providing comprehensive documentation for projects, including user guides, API references, and technical specifications. 
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;
