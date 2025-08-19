import React, { useState } from 'react';
import { useDarkMode } from '../hooks/useDarkMode';

function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const isDark = useDarkMode();
  const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');

  return (
    <div>
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: isDark ? '#2a2a2a' : 'white',
          border: '2px solid #0d6efd',
          color: '#0d6efd',
          width: '50px',
          height: '50px',
          borderRadius: '8px',
          fontSize: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          cursor: 'pointer'
        }}
      >
        ☰
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 2
          }}
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '20%',
        height: '100%',
        backgroundColor: isDark ? '#1e1e1e' : 'white',
        color: isDark ? '#e0e0e0' : '#333',
        boxShadow: '5px 0 25px rgba(0,0,0,0.4)',
        zIndex: 3,
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.35s ease-out',
        padding: '20px',
        boxSizing: 'border-box',
        fontFamily: 'Inter, sans-serif',
        overflowY: 'auto'
      }}>
        {/* Close */}
        <button
          onClick={() => setIsOpen(false)}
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

        {/* Header */}
        <h2 style={{
          color: '#0d6efd',
          fontSize: '1.4rem',
          fontWeight: '600',
          borderBottom: isDark ? '1px solid #444' : '1px solid #ddd',
          paddingBottom: '10px',
          marginTop: '50px'
        }}>
          Navigation
        </h2>

        {/* Links */}
        <nav style={{ marginTop: '20px' }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              { path: '/', label: 'Home' },
              { path: '/courses', label: 'Courses' },
              { path: '/resources', label: 'Resources' },
              { path: '/self-assessment', label: 'Self-Assessment' },
              { path: '/about', label: 'About' },
              { path: '/contact', label: 'Contact' }
            ].map(item => (
              <li key={item.path} style={{ marginBottom: '15px' }}>
                <a
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    color: isDark ? '#80d0ff' : '#0d6efd',
                    textDecoration: 'none'
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Achievements */}
        <div style={{
          borderTop: isDark ? '1px solid #444' : '1px solid #eee',
          paddingTop: '20px',
          marginTop: '25px'
        }}>
          <h3 style={{ color: '#0d6efd', fontSize: '1.2rem', marginBottom: '12px' }}>🏆 My Achievements</h3>
          {achievements.length === 0 ? (
            <p style={{ fontSize: '0.95rem', color: isDark ? '#aaa' : '#777' }}>No badges yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {achievements.map((badge, i) => (
                <li
                  key={i}
                  style={{
                    background: isDark ? '#2a2a2a' : '#f8f9ff',
                    border: isDark ? '1px solid #444' : '1px solid #ddd',
                    borderRadius: '6px',
                    padding: '10px 12px',
                    fontSize: '0.95rem',
                    color: isDark ? '#80d0ff' : '#0d6efd',
                    marginBottom: '8px'
                  }}
                >
                  ✅ {badge}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;