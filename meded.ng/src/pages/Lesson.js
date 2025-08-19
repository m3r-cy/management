import React from 'react';

function Lesson() {
  const isDark = document.body.classList.contains('dark-mode');

  return (
    <div style={{ 
      padding: '60px 0',
      background: isDark ? '#1a1a1a' : '#f9f9f9',
      color: isDark ? '#e0e0e0' : '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
        <h2>Anatomy of the Human Heart</h2>
        <p>
          This lesson is based on educational materials from the{' '}
          <strong>World Health Organization (WHO)</strong>,{' '}
          <strong>Nigeria Centre for Disease Control (NCDC)</strong>, and{' '}
          <strong>UNICEF</strong> health education programs.
        </p>

        <img
          src="https://placehold.co/800x400/0d6efd/ffffff?text=Heart+Anatomy+Diagram"
          alt="Heart Anatomy"
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: '12px',
            margin: '25px 0',
            boxShadow: isDark 
              ? '0 4px 12px rgba(0,0,0,0.5)' 
              : '0 4px 12px rgba(0,0,0,0.1)'
          }}
        />

        <h3>Structure of the Heart</h3>
        <p>
          The human heart has four chambers: two atria (upper) and two ventricles (lower). 
          It pumps blood through the pulmonary and systemic circulations.
        </p>

        <h3>Key Functions</h3>
        <ul style={{ 
          listStyle: 'disc', 
          paddingLeft: '20px', 
          margin: '15px 0' 
        }}>
          <li><strong>Right Side:</strong> Pumps blood to the lungs (pulmonary circulation)</li>
          <li><strong>Left Side:</strong> Pumps oxygenated blood to the body (systemic circulation)</li>
          <li><strong>Valves:</strong> Ensure one-way blood flow</li>
        </ul>

        <div style={{
          background: isDark ? '#2a2a2a' : '#f0f4fc',
          border: `1px solid ${isDark ? '#444' : '#0d6efd'}`,
          borderRadius: '12px',
          padding: '20px',
          margin: '30px 0',
          fontSize: '0.95rem',
          fontStyle: 'italic'
        }}>
          <strong>Note:</strong> This content is adapted from WHO and NCDC cardiovascular health education modules 
          for training healthcare workers and students.
        </div>

        <a href="/courses" className="btn">← Back to Courses</a>
      </div>
    </div>
  );
}

export default Lesson;