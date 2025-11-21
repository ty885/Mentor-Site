import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav>
        <div className="logo">App.</div>
        0
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#directory">Directory</a></li>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
        <button className="support-btn">Support Us</button>
      </nav>

      {/* Sidebar Menu */}
      <div className="sidebar-menu">
        <a href="#programs" className="menu-item">Programs</a>
        <a href="#mentor" className="menu-item active">Mentor Center</a>
        <a href="#contact" className="menu-item">Contact Us</a>
        <a href="#directory" className="menu-item">Directory</a>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1>Really Cool Websites From App To Match</h1>
            <p>Consistent Support. Opportunity. Access to Resources.</p>
            <button className="learn-more-btn">Learn More</button>
          </div>
          <div className="info-card">
            <h3>About App To Match Apps and Websites</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="search-bar">
              <input type="text" placeholder="Virtual Mentorship Network" />
              <button>🔍</button>
            </div>
          </div>
        </div>
      </section>

      {/* Em Section */}
      <section className="mentor-section">
        <div className="section-header">
          <h2>Em.</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.dolore magna aliqua.</p>
          <button className="explore-btn">Explore</button>
        </div>
      </section>

      {/* Education Section */}
      <section className="education-section">
        <div className="education-header">
          <div className="education-title">
            <div className="explore-badge">
              <span>Explore</span>
            </div>
            <h2>Mentor Center</h2>
          </div>
          <div className="education-content">
            <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Education By A Mentor</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque accumsan mauris, sed vehicula locus tincidunt sit amet. Praesent fermentum nisl at orci pharetra, a tincidunt odio ultricies. Fusce at ligula nec nunc volutpat semper et non arcu. Proin vitae suscipit quam, et venenatis purus.</p>
            <div className="navigation-arrows">
              <button className="arrow-btn">←</button>
              <button className="arrow-btn">→</button>
            </div>
          </div>
        </div>
        <div className="image-grid">
          <div className="image-box"></div>
          <div className="image-box"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">64</div>
            <div className="stat-label">Divi Meetups Held</div>
          </div>
          
          <div className="stat-item center-image">
            <div className="stat-image main-image"></div>
          </div>
          
          <div className="stat-item">
            <div className="stat-number">22</div>
            <div className="stat-label">Sponsors</div>
          </div>
          
          <div className="stat-item left-image">
            <div className="stat-image teamwork-image"></div>
            <div className="stat-text">We are here</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-number">400</div>
            <div className="stat-label">Attendees</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-image speaker-image"></div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-overlay">
          <div className="footer-content">
            <h2 className="footer-title">Em.</h2>
            <p className="footer-subtitle">We are here</p>
            
            <div className="footer-info">
              <p><strong>Company Name Changed</strong></p>
              <p>San Diegio, CA</p>
              <p>(619) 689-8100</p>
              <p>Lorem ipsum dolor@gmail.com</p>
              <p>Lorem ipsum dolor sit amet, consectetur</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;