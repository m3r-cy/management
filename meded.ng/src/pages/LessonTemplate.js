import React from 'react';

function LessonTemplate({ title, source, children }) {
  // Determine color based on title
  const getTitleColor = (title) => {
    if (title.toLowerCase().includes('anatomy') || title.toLowerCase().includes('physiology')) {
      return '#0d6efd';
    } else if (title.toLowerCase().includes('cardiovascular') || title.toLowerCase().includes('heart')) {
      return '#dc3545';
    } else if (title.toLowerCase().includes('respiratory') || title.toLowerCase().includes('lung')) {
      return '#28a745';
    } else if (title.toLowerCase().includes('infectious') || title.toLowerCase().includes('disease')) {
      return '#ffc107';
    } else if (title.toLowerCase().includes('child') || title.toLowerCase().includes('health')) {
      return '#6f42c1';
    } else if (title.toLowerCase().includes('public') || title.toLowerCase().includes('health')) {
      return '#17a2b8';
    }
    return '#0d6efd'; // Default color
  };

  const color = getTitleColor(title);

  return (
    <div style={{ 
      padding: '40px 0', // Reduced from 60px
      background: '#f9f9f9',
      color: '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
        <div style={{
          textAlign: 'center',
          marginBottom: '30px', // Reduced from 40px
          padding: '15px', // Reduced from 20px
          background: 'white',
          borderRadius: '12px', // Slightly reduced from 15px
          boxShadow: '0 6px 20px rgba(0,0,0,0.1)', // Reduced shadow
          border: `2px solid ${color}` // Slightly reduced from 3px
        }}>
          <h1 style={{ 
            color: color, 
            marginBottom: '10px', // Reduced from 15px
            fontSize: '2.2rem', // Reduced from 2.8rem
            fontWeight: '700'
          }}>
            {title}
          </h1>
          <p style={{ 
            color: '#666',
            fontSize: '1rem', // Reduced from 1.2rem
            fontStyle: 'italic'
          }}>
            Source: {source}
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}

export default LessonTemplate;