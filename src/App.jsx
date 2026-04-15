import React, { useState } from "react";
import './styles.css';
import abrhaImage from './assets/abrha.jpg';

// Import components
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Elearning from './components/Elearning';
import Bookstore from './components/Bookstore';
import CollegeManagement from './components/CollegeManagement';
import Grade12Guide from './components/Grade12Guide';
import ParkingSystem from './components/ParkingSystem';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <div>
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Hello.</h1>
                  <h2 className="hero-subtitle">I'm Abrham Tesfa</h2>
                  <h3 className="hero-role">Software Developer</h3>
                  <div className="hero-buttons">
                    <button className="btn btn-primary">Hire Me</button>
                    <button className="btn btn-secondary">Contact Info</button>
                  </div>
                </div>
                <div className="hero-image">
                  <div className="profile-container">
                    <div className="profile-circle">
                      <div className="profile-inner">
                        <img src={abrhaImage} alt="Abrham Tesfa" />
                      </div>
                    </div>
                    <div className="decorative-circle decorative-circle-1"></div>
                    <div className="decorative-circle decorative-circle-2"></div>
                  </div>
                </div>
              </div> {/* Closing hero-content */}
            </section>
            {/* Services Section */}
            <Services />
            {/* About Section */}
            <About />
          </div>
        );
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'projects':
        return <Projects setCurrentPage={setCurrentPage} />;
      case 'e-learning':
        return <Elearning />;
      case 'bookstore':
        return <Bookstore />;
      case 'college-management':
        return <CollegeManagement />;
      case 'grade12-guide':
        return <Grade12Guide />;
      case 'parking-system':
        return <ParkingSystem />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <div>
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Hello.</h1>
                  <h2 className="hero-subtitle">I'm Abrham Tesfa</h2>
                  <h3 className="hero-role">Software Developer</h3>
                  <div className="hero-buttons">
                    <button className="btn btn-primary">Hire Me</button>
                    <button className="btn btn-secondary">Contact Info</button>
                  </div>
                </div>
                <div className="hero-image">
                  <div className="profile-container">
                    <div className="profile-circle">
                      <div className="profile-inner">
                        <img src={abrhaImage} alt="Abrham Tesfa" />
                      </div>
                    </div>
                    <div className="decorative-circle decorative-circle-1"></div>
                    <div className="decorative-circle decorative-circle-2"></div>
                  </div>
                </div>
              </div> {/* Closing hero-content */}
            </section>
            {/* Services Section */}
            <Services />
            {/* About Section */}
            <About />
          </div>
        );
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <a href="#" onClick={() => setCurrentPage('home')} className="navbar-brand">Abrham Tesfa</a>
        <ul className="navbar-menu">
          <li><a href="#" onClick={() => setCurrentPage('home')}>Home</a></li>
          <li><a href="#" onClick={() => setCurrentPage('about')}>About</a></li>
          <li><a href="#" onClick={() => setCurrentPage('services')}>Services</a></li>
          <li><a href="#" onClick={() => setCurrentPage('projects')}>Projects</a></li>
          <li><a href="#" onClick={() => setCurrentPage('contact')}>Contact</a></li>
        </ul>
        <button className="mobile-menu-btn">
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      {/* Page Content */}
      {renderPage()}
    </div>
  );
}

export default App;