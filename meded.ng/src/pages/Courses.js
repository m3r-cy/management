import React from 'react';

function Courses() {
  const topics = [
    { 
      id: 'anatomy',
      name: "Anatomy & Physiology", 
      desc: "Learn the structure and function of the human body.", 
      link: "/lesson-anatomy",
      image: "https://placehold.co/350x200/0d6efd/ffffff?text=Anatomy",
      color: "#0d6efd"
    },
    { 
      id: 'cardiovascular',
      name: "Cardiovascular System", 
      desc: "Study the heart, blood vessels, and circulation.", 
      link: "/lesson-cardiovascular",
      image: "https://placehold.co/350x200/dc3545/ffffff?text=Cardiovascular",
      color: "#dc3545"
    },
    { 
      id: 'respiratory',
      name: "Respiratory System", 
      desc: "Understand lungs, breathing, and gas exchange.", 
      link: "/lesson-respiratory",
      image: "https://placehold.co/350x200/28a745/ffffff?text=Respiratory",
      color: "#28a745"
    },
    { 
      id: 'infectious',
      name: "Infectious Diseases", 
      desc: "Learn about common infections and prevention (NCDC focus).", 
      link: "/lesson-infectious",
      image: "https://placehold.co/350x200/ffc107/000000?text=Infectious",
      color: "#ffc107"
    },
    { 
      id: 'child-health',
      name: "Child Health (UNICEF)", 
      desc: "Pediatric care, immunization, and nutrition.", 
      link: "/lesson-child-health",
      image: "https://placehold.co/350x200/6f42c1/ffffff?text=Child+Health",
      color: "#6f42c1"
    },
    { 
      id: 'public-health',
      name: "Public Health (WHO)", 
      desc: "Epidemiology, prevention, and community health.", 
      link: "/lesson-public-health",
      image: "https://placehold.co/350x200/17a2b8/ffffff?text=Public+Health",
      color: "#17a2b8"
    }
  ];

  return (
    <div style={{ 
      padding: '60px 0',
      background: '#f9f9f9',
      color: '#333'
    }}>
      <div className="container">
        <h2 style={{ 
          textAlign: 'center', 
          color: '#0d6efd', 
          marginBottom: '50px',
          fontSize: '2.5rem',
          fontWeight: '800',
          lineHeight: '1.2'
        }}>
          Choose a Topic:
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {topics.map((topic) => (
            <div key={topic.id} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '20px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
              border: '1px solid rgba(0,0,0,0.1)',
              textAlign: 'center',
              transition: 'all 0.4s ease',
              cursor: 'pointer',
              transform: 'translateY(0)',
              height: '100%',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-8px)';
              e.target.style.boxShadow = '0 12px 25px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
            }}
            onClick={() => window.location.href = topic.link}
            >
              {/* Image Container */}
              <div style={{
                height: '150px',
                borderRadius: '10px',
                overflow: 'hidden',
                marginBottom: '15px',
                position: 'relative'
              }}>
                <img
                  src={topic.image}
                  alt={topic.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/350x200/' + topic.color.replace('#', '') + '/ffffff?text=' + encodeURIComponent(topic.name);
                    e.target.onerror = null;
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                  pointerEvents: 'none'
                }}></div>
              </div>

              {/* Topic Heading with Design */}
              <div style={{
                position: 'relative',
                marginBottom: '15px'
              }}>
                <h3 style={{ 
                  color: topic.color, 
                  marginBottom: '10px',
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  lineHeight: '1.3'
                }}>
                  {topic.name}
                </h3>
                <div style={{
                  width: '50px',
                  height: '3px',
                  background: topic.color,
                  margin: '0 auto',
                  borderRadius: '2px'
                }}></div>
              </div>

              <p style={{ 
                color: '#555', 
                marginBottom: '20px',
                fontSize: '0.95rem',
                lineHeight: '1.5',
                minHeight: '60px'
              }}>
                {topic.desc}
              </p>
              
              <div style={{
                padding: '12px 25px',
                background: 'linear-gradient(45deg, ' + topic.color + ', ' + topic.color.replace('#', '#00') + ')',
                color: 'white',
                borderRadius: '50px',
                fontWeight: '600',
                fontSize: '1rem',
                display: 'inline-block',
                cursor: 'pointer',
                transition: 'all 0.3s',
                textDecoration: 'none',
                boxShadow: '0 4px 10px rgba(' + (topic.color === '#0d6efd' ? '13, 110, 253' : 
                  topic.color === '#dc3545' ? '220, 53, 69' : 
                  topic.color === '#28a745' ? '40, 167, 69' : 
                  topic.color === '#ffc107' ? '255, 193, 7' : 
                  topic.color === '#6f42c1' ? '111, 66, 193' : '23, 162, 184') + ', 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 15px rgba(' + (topic.color === '#0d6efd' ? '13, 110, 253' : 
                  topic.color === '#dc3545' ? '220, 53, 69' : 
                  topic.color === '#28a745' ? '40, 167, 69' : 
                  topic.color === '#ffc107' ? '255, 193, 7' : 
                  topic.color === '#6f42c1' ? '111, 66, 193' : '23, 162, 184') + ', 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 10px rgba(' + (topic.color === '#0d6efd' ? '13, 110, 253' : 
                  topic.color === '#dc3545' ? '220, 53, 69' : 
                  topic.color === '#28a745' ? '40, 167, 69' : 
                  topic.color === '#ffc107' ? '255, 193, 7' : 
                  topic.color === '#6f42c1' ? '111, 66, 193' : '23, 162, 184') + ', 0.3)';
              }}
              >
                View Lessons →
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;