import React, { useState, useEffect } from 'react';

function NavigationBar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 868);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Navigation items
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Courses", path: "/courses" },
    { label: "Resources", path: "/resources" },
    { label: "Self-Assessment", path: "/self-assessment" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <>
      {/* Desktop Navigation Bar */}
      {!isMobile && (
        <nav style={{
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          padding: '15px 0',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: '1px solid #eee',
          textDecoration: 'none',
        }}>
          <div className="container" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            {/* Logo */}
            <div style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              color: '#0d6efd'
            }}>
              MedEd.ng
            </div>

            {/* Navigation Links */}
            <div style={{
              display: 'flex',
              gap: '5px'
            }}>
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.path}
                  style={{
                    background: 'rgba(13, 110, 253, 0.1)',
                    color: '#0d6efd',
                    border: '1px solid rgba(13, 110, 253, 0.2)',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = 'rgba(13, 110, 253, 0.2)';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = 'rgba(13, 110, 253, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Mobile Navigation */}
      {isMobile && (
        <>
          {/* Mobile Top Bar */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            padding: '15px 20px',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            borderBottom: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            {/* Logo */}
            <div style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#0d6efd'
            }}>
              🩺MedEd.ng
            </div>

            {/* Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              style={{
                background: 'rgba(13, 110, 253, 0.1)',
                border: '1px solid rgba(13, 110, 253, 0.2)',
                color: '#0d6efd',
                width: '45px',
                height: '45px',
                borderRadius: '8px',
                fontSize: '1.3rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ☰
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <>
              {/* Background Overlay */}
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 1001
                }}
                onClick={() => setIsMenuOpen(false)}
              ></div>

              {/* Slide-in Menu */}
              <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '80%',
                height: '100%',
                backgroundColor: 'white',
                color: '#333',
                boxShadow: '5px 0 25px rgba(0,0,0,0.4)',
                zIndex: 1002,
                transform: 'translateX(0)',
                transition: 'transform 0.3s ease',
                padding: '20px',
                boxSizing: 'border-box',
                fontFamily: 'Inter, sans-serif',
                overflowY: 'auto'
              }}>
                {/* Close Button */}
                <button
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    background: '#f0f4fc',
                    border: '1px solid #ccc',
                    borderRadius: '6px',
                    width: '40px',
                    height: '40px',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    float: 'right'
                  }}
                >
                  ×
                </button>

                {/* Menu Content */}
                <div style={{ marginTop: '70px' }}>
                  <h2 style={{ 
                    color: '#0d6efd', 
                    marginBottom: '30px',
                    fontSize: '1.8rem',
                    textAlign: 'center'
                  }}>
                    Navigation
                  </h2>
                  
                  <nav>
                    <ul style={{ 
                      listStyle: 'none', 
                      padding: 0 
                    }}>
                      {navItems.map((item, index) => (
                        <li key={index} style={{ marginBottom: '15px' }}>
                          <a
                            href={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            style={{
                              fontSize: '1.2rem',
                              color: '#0d6efd',
                              textDecoration: 'none',
                              display: 'block',
                              padding: '15px 20px',
                              borderRadius: '8px',
                              background: '#f8f9ff',
                              border: '1px solid #ddd',
                              fontWeight: '600'
                            }}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}

export default NavigationBar;