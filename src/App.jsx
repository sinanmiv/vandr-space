import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './App.css';

// Import Pages
import Home from './pages/Home';
import Dentistry from './pages/Dentistry';
import SmallBusiness from './pages/SmallBusiness';
import Work from './pages/Work';
import About from './pages/About';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

function App() {
  const [page, setPage] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigate to page and scroll to top
  const go = (pageId) => {
    setPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };

  // Track scroll position for header glassmorphism and scroll rail progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      document.documentElement.style.setProperty('--scroll-percent', `${scrollPercent}%`);
      
      if (scrollTop > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set correct values
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]); // Recalculate scroll height range when pages change

  // Reveal elements on scroll using IntersectionObserver
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-item');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [page]);

  // Determine if header context is light or dark (About is light, others dark)
  const isHeaderLight = page === 'about' && !scrolled;

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home go={go} />;
      case 'dentistry':
        return <Dentistry go={go} />;
      case 'small-business':
        return <SmallBusiness go={go} />;
      case 'work':
        return <Work go={go} />;
      case 'about':
        return <About go={go} />;
      case 'journal':
        return <Journal />;
      case 'contact':
        return <Contact />;
      default:
        return <Home go={go} />;
    }
  };

  return (
    <div className="vandr-root">
      {/* Scroll Progress Rail (Desktop Only) */}
      <div className="scroll-rail-container">
        <div className="scroll-rail-fill"></div>
      </div>

      {/* Header Navigation */}
      <header className={`vandr-header ${scrolled ? 'scrolled' : ''} ${isHeaderLight ? 'theme-light' : 'theme-dark'}`}>
        <div className="vandr-logo" onClick={() => go('home')}>
          VANDR<span className="dot"></span><span className="sub">space</span>
        </div>

        {/* Desktop Links */}
        <nav className="vandr-nav-desktop">
          <button className={`nav-link ${page === 'dentistry' ? 'active' : ''}`} onClick={() => go('dentistry')}>Dentistry</button>
          <button className={`nav-link ${page === 'small-business' ? 'active' : ''}`} onClick={() => go('small-business')}>Small Business</button>
          <button className={`nav-link ${page === 'work' ? 'active' : ''}`} onClick={() => go('work')}>Work</button>
          <button className={`nav-link ${page === 'about' ? 'active' : ''}`} onClick={() => go('about')}>About</button>
          <button className={`nav-link ${page === 'journal' ? 'active' : ''}`} onClick={() => go('journal')}>Journal</button>
          <button className="btn btn-outline-pill" style={{ marginLeft: 16 }} onClick={() => go('contact')}>Book a consultation</button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-panel ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <button className="mobile-nav-link" onClick={() => go('home')}>Home</button>
          <button className="mobile-nav-link" onClick={() => go('dentistry')}>Dentistry</button>
          <button className="mobile-nav-link" onClick={() => go('small-business')}>Small Business</button>
          <button className="mobile-nav-link" onClick={() => go('work')}>Work</button>
          <button className="mobile-nav-link" onClick={() => go('about')}>About</button>
          <button className="mobile-nav-link" onClick={() => go('journal')}>Journal</button>
          <button className="mobile-nav-link" onClick={() => go('contact')}>Contact</button>
          
          <div className="mobile-nav-cta">
            <button className="btn btn-primary" onClick={() => go('contact')}>Book a consultation</button>
          </div>
        </div>
      </div>

      {/* Active Page View */}
      <main className={`page-container ${page === 'about' ? 'theme-light' : 'theme-dark'}`}>
        {renderPage()}
      </main>

      {/* Footer (Dark Theme on all pages) */}
      <footer className="vandr-footer theme-dark">
        <div className="footer-grid">
          {/* Brand Blurb Column */}
          <div className="footer-col">
            <div className="footer-logo">
              VANDR<span className="dot"></span><span className="sub">space</span>
            </div>
            <p className="footer-blurb">
              A premium creative consultancy combining brand strategy, editorial design, AI automation and growth consulting — with dentistry as our flagship clinical specialization.
            </p>
          </div>

          {/* Studio Links Column */}
          <div className="footer-col">
            <h4 className="footer-title">Studio</h4>
            <div className="footer-links">
              <button onClick={() => go('about')}>About</button>
              <button onClick={() => go('work')}>Selected Work</button>
              <button onClick={() => go('journal')}>Journal</button>
            </div>
          </div>

          {/* Practice Links Column */}
          <div className="footer-col">
            <h4 className="footer-title">Practice</h4>
            <div className="footer-links">
              <button onClick={() => go('dentistry')}>Dentistry</button>
              <button onClick={() => go('small-business')}>Small Business</button>
            </div>
          </div>

          {/* Connect Column */}
          <div className="footer-col">
            <h4 className="footer-title">Connect</h4>
            <div className="footer-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>

          {/* Start Column */}
          <div className="footer-col">
            <h4 className="footer-title">Start</h4>
            <div className="footer-links">
              <button onClick={() => go('contact')} style={{ fontWeight: 500, color: 'var(--brass-light)' }}>Book a consultation</button>
              <a href="mailto:vandrspace10@gmail.com">vandrspace10@gmail.com</a>
              <a 
                href="https://wa.me/918921122751?text=Hello%20Dr%20Muhammed%20Sinan%2C%20I'd%20like%20to%20discuss%20a%20branding%20project%20for%20my%20practice."
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 13 }}
              >
                WhatsApp: +91 89211 22751
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="copyright">
            © {new Date().getFullYear()} VANDR.space. All rights reserved.
          </div>
          <div className="footer-tagline">
            Building brands that matter.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action */}
      <a 
        href="https://wa.me/918921122751?text=Hello%20Dr%20Muhammed%20Sinan%2C%20I'd%20like%20to%20discuss%20a%20branding%20project%20for%20my%20practice." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        aria-label="Contact on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.731-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.58 2.022 14.102.99 11.474.99 6.037.99 1.612 5.36 1.608 10.79c-.001 1.765.485 3.483 1.411 5.013l-.979 3.57 3.666-.96c1.554.848 3.102 1.285 4.942 1.285zm11.362-6.803c-.306-.152-1.808-.888-2.086-.989-.278-.101-.482-.152-.684.152-.202.304-.785.989-.962 1.192-.177.203-.354.228-.66.076-1.13-.567-1.964-.984-2.735-2.302-.193-.33-.193-.574-.082-.767.108-.189.306-.354.459-.532.153-.177.204-.304.306-.506.101-.203.051-.38-.026-.532-.076-.152-.684-1.647-.938-2.255-.248-.595-.499-.514-.684-.523-.177-.008-.38-.01-.582-.01-.203 0-.532.076-.81.38-.278.304-1.063 1.039-1.063 2.533 0 1.494 1.088 2.938 1.24 3.14 0 .152 2.142 3.25 5.144 4.542.714.307 1.272.49 1.707.629.717.227 1.37.195 1.887.118.577-.087 1.808-.736 2.062-1.445.253-.709.253-1.317.177-1.445-.076-.127-.278-.203-.583-.355z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;
