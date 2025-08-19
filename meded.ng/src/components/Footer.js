import React from 'react';

function Footer() {
  return (
    <footer style={{
      background: '#f0f4fc',
      color: '#333',
      borderTop: '1px solid #d0d8e8',
      paddingTop: '50px',
      paddingBottom: '30px',
      fontFamily: 'Inter, sans-serif',
      marginTop: '60px'
    }}>
      <div className="container">
        {/* Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          
          {/* Column 1: About */}
          <div>
            <h3 style={{
              color: '#0d6efd',
              fontSize: '1.4rem',
              marginBottom: '15px',
              fontFamily: 'Bebas Neue, sans-serif'
            }}>
              MedEd.ng
            </h3>
            <p style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
              Free medical education for students in Nigeria and beyond. 
              Built with care to support learning, revision, and excellence.
            </p>
          </div>

          {/* Column 2: Content Sources */}
          <div>
            <h3 style={{
              color: '#0d6efd',
              fontSize: '1.2rem',
              marginBottom: '15px'
            }}>
              📚 Content Sources
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              fontSize: '0.95rem',
              lineHeight: '1.8'
            }}>
              <li>🌐 <a href="https://who.int" target="_blank" rel="noreferrer" style={{ color: '#0d6efd', textDecoration: 'none' }}>World Health Organization (WHO)</a></li>
              <li>🇳🇬 <a href="https://ncdc.gov.ng" target="_blank" rel="noreferrer" style={{ color: '#0d6efd', textDecoration: 'none' }}>Nigeria Centre for Disease Control (NCDC)</a></li>
              <li>👶 <a href="https://unicef.org" target="_blank" rel="noreferrer" style={{ color: '#0d6efd', textDecoration: 'none' }}>UNICEF Health Programs</a></li>
            </ul>
          </div>

          {/* Column 3: Support This Project */}
          <div>
            <h3 style={{
              color: '#0d6efd',
              fontSize: '1.2rem',
              marginBottom: '15px'
            }}>
              💡 Support This Project
            </h3>
            <p style={{ fontSize: '0.95rem', marginBottom: '15px' }}>
              This site is 100% free. If you find it helpful, consider supporting its growth.
            </p>
            <div style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap'
            }}>
              <a
                href="https://buymeacoffee.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  background: 'transparent',
                  border: '2px solid #0d6efd',
                  color: '#0d6efd',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#0d6efd';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#0d6efd';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                ☕ Buy Me a Coffee
              </a>
              <a
                href="https://paypal.me"
                target="_blank"
                rel="noreferrer"
                style={{
                  background: 'transparent',
                  border: '2px solid #0d6efd',
                  color: '#0d6efd',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#0d6efd';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#0d6efd';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                💳 Donate via PayPal
              </a>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h3 style={{
              color: '#0d6efd',
              fontSize: '1.2rem',
              marginBottom: '15px'
            }}>
              🔗 Quick Links
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              fontSize: '0.95rem',
              lineHeight: '2'
            }}>
              <li><a href="/courses" style={{ color: '#0d6efd', textDecoration: 'none' }}>📚 Courses</a></li>
              <li><a href="/resources" style={{ color: '#0d6efd', textDecoration: 'none' }}>📎 Resources</a></li>
              <li><a href="/self-assessment" style={{ color: '#0d6efd', textDecoration: 'none' }}>🧪 Self-Assessment</a></li>
              <li><a href="/about" style={{ color: '#0d6efd', textDecoration: 'none' }}>ℹ️ About</a></li>
              <li><a href="/contact" style={{ color: '#0d6efd', textDecoration: 'none' }}>📬 Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #d0d8e8',
          paddingTop: '20px',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: '#666'
        }}>
          <p>
            &copy; {new Date().getFullYear()} MedEd.ng | 
            <em> Free for all medical students. No rights reserved.</em>
          </p>
          <p style={{ marginTop: '8px' }}>
            Made with 💙 for Nigerian and African healthcare learners.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;