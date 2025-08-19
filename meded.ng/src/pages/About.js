import React from 'react';

function About() {
  return (
    <div style={{ 
      padding: '60px 0',
      background: '#f9f9f9',
      color: '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
        {/* Hero Section */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '60px',
          padding: '40px 20px'
        }}>
          <h1 style={{ 
            color: '#0d6efd', 
            fontSize: '3.5rem',
            marginBottom: '20px',
            fontWeight: '800',
            lineHeight: '1.2'
          }}>
            About MedEd.ng
          </h1>
          <p style={{ 
            fontSize: '1.4rem',
            color: '#555',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Free medical education for every student in Nigeria and beyond
          </p>
        </div>

        {/* Personal Story Section */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          marginBottom: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '40px'
          }}>
            <div style={{
              fontSize: '5rem',
              marginBottom: '25px',
              color: '#0d6efd'
            }}>
              👩‍🎓
            </div>
            <h2 style={{ 
              color: '#0d6efd', 
              fontSize: '2.5rem',
              marginBottom: '20px',
              fontWeight: '700'
            }}>
              A Student's Journey
            </h2>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            <div>
              <p style={{ 
                fontSize: '1.2rem',
                lineHeight: '1.8',
                marginBottom: '25px'
              }}>
                MedEd.ng was born from the passion and dedication of an aspiring medical student who understood the challenges of accessing quality educational resources in Nigeria. 
              </p>
              <p style={{ 
                fontSize: '1.2rem',
                lineHeight: '1.8',
                marginBottom: '25px'
              }}>
                Through countless hours of study, research, and technical work on her computer, she created this platform to help fellow students succeed in their medical journey. 
              </p>
              <p style={{ 
                fontSize: '1.2rem',
                lineHeight: '1.8',
                marginBottom: '25px'
              }}>
                Her journey was supported by her instructor, Mr Suhaib Yola, who guided her through complex medical concepts and encouraged her to share her knowledge with others.
              </p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '30px',
              background: 'linear-gradient(135deg, #f0f4fc 0%, #e3f2fd 100%)',
              borderRadius: '15px',
              border: '2px dashed #0d6efd'
            }}>
              <div style={{
                fontSize: '4rem',
                marginBottom: '20px'
              }}>
                💡
              </div>
              <h3 style={{ 
                color: '#0d6efd',
                marginBottom: '15px',
                fontSize: '1.5rem'
              }}>
                Built with ❤️ and Code
              </h3>
              <p style={{ 
                fontSize: '1.1rem',
                color: '#555',
                lineHeight: '1.6'
              }}>
                Created entirely by a medical student using her computer skills and the support of her teachers and mentors.
              </p>
            </div>
          </div>
        </div>

        {/* Resources Section */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          marginBottom: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#0d6efd', 
            fontSize: '2.5rem',
            marginBottom: '40px',
            textAlign: 'center',
            fontWeight: '700'
          }}>
            Our Educational Resources
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px'
          }}>
            <div style={{
              background: '#f8f9ff',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              border: '1px solid #0d6efd',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '20px',
                color: '#0d6efd'
              }}>
                🌍
              </div>
              <h3 style={{ 
                color: '#0d6efd', 
                marginBottom: '15px',
                fontSize: '1.6rem'
              }}>
                World Health Organization (WHO)
              </h3>
              <p style={{ 
                fontSize: '1rem',
                color: '#555',
                lineHeight: '1.6'
              }}>
                Global health guidelines, disease prevention strategies, and evidence-based medical protocols.
              </p>
            </div>

            <div style={{
              background: '#f8f9ff',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              border: '1px solid #dc3545',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '20px',
                color: '#dc3545'
              }}>
                🇳🇬
              </div>
              <h3 style={{ 
                color: '#dc3545', 
                marginBottom: '15px',
                fontSize: '1.6rem'
              }}>
                Nigeria Centre for Disease Control (NCDC)
              </h3>
              <p style={{ 
                fontSize: '1rem',
                color: '#555',
                lineHeight: '1.6'
              }}>
                Local health protocols, disease surveillance, and public health guidelines specific to Nigeria.
              </p>
            </div>

            <div style={{
              background: '#f8f9ff',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              border: '1px solid #28a745',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '20px',
                color: '#28a745'
              }}>
                👶
              </div>
              <h3 style={{ 
                color: '#28a745', 
                marginBottom: '15px',
                fontSize: '1.6rem'
              }}>
                UNICEF
              </h3>
              <p style={{ 
                fontSize: '1rem',
                color: '#555',
                lineHeight: '1.6'
              }}>
                Child health programs, nutrition guidelines, and community health initiatives.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          marginBottom: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#0d6efd', 
            fontSize: '2.5rem',
            marginBottom: '40px',
            textAlign: 'center',
            fontWeight: '700'
          }}>
            Our Mission
          </h2>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            <div style={{
              display: 'flex',
              gap: '30px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                fontSize: '2.5rem',
                color: '#0d6efd',
                flexShrink: 0
              }}>
                🎯
              </div>
              <div>
                <h3 style={{ 
                  color: '#0d6efd', 
                  marginBottom: '15px',
                  fontSize: '1.6rem'
                }}>
                  Making Quality Education Accessible
                </h3>
                <p style={{ 
                  fontSize: '1.1rem',
                  lineHeight: '1.7',
                  color: '#555'
                }}>
                  To make high-quality medical education freely accessible to all students, 
                  regardless of their location or economic background.
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '30px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                fontSize: '2.5rem',
                color: '#0d6efd',
                flexShrink: 0
              }}>
                📚
              </div>
              <div>
                <h3 style={{ 
                  color: '#0d6efd', 
                  marginBottom: '15px',
                  fontSize: '1.6rem'
                }}>
                  Empowering Future Healthcare Workers
                </h3>
                <p style={{ 
                  fontSize: '1.1rem',
                  lineHeight: '1.7',
                  color: '#555'
                }}>
                  We believe that knowledge should be shared, not sold – and that every aspiring 
                  healthcare worker deserves the best learning resources.
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '30px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                fontSize: '2.5rem',
                color: '#0d6efd',
                flexShrink: 0
              }}>
                🌟
              </div>
              <div>
                <h3 style={{ 
                  color: '#0d6efd', 
                  marginBottom: '15px',
                  fontSize: '1.6rem'
                }}>
                  Building a Better Tomorrow
                </h3>
                <p style={{ 
                  fontSize: '1.1rem',
                  lineHeight: '1.7',
                  color: '#555'
                }}>
                  Our goal is to help train the next generation of healthcare professionals in Nigeria 
                  and beyond, ensuring they have the knowledge and skills to serve their communities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          marginBottom: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#0d6efd', 
            fontSize: '2.5rem',
            marginBottom: '40px',
            textAlign: 'center',
            fontWeight: '700'
          }}>
            💡 Support This Project
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            <div>
              <p style={{ 
                fontSize: '1.3rem',
                marginBottom: '30px',
                color: '#555',
                lineHeight: '1.6'
              }}>
                This site is 100% free and always will be. If you find it helpful, 
                consider supporting its growth:
              </p>
              
              <div style={{
                display: 'flex',
                gap: '20px',
                flexWrap: 'wrap'
              }}>
                <a
                  href="https://buymeacoffee.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '18px 35px',
                    background: 'linear-gradient(45deg, #FFDD00, #FFA500)',
                    color: '#000',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: '700',
                    fontSize: '1.2rem',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    boxShadow: '0 6px 15px rgba(255, 221, 0, 0.3)',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(255, 221, 0, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 6px 15px rgba(255, 221, 0, 0.3)';
                  }}
                >
                  ☕ Buy Me a Coffee
                </a>
                
                <a
                  href="https://paypal.me"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '18px 35px',
                    background: 'linear-gradient(45deg, #0070ba, #003366)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: '700',
                    fontSize: '1.2rem',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    boxShadow: '0 6px 15px rgba(0, 112, 186, 0.3)',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(0, 112, 186, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 6px 15px rgba(0, 112, 186, 0.3)';
                  }}
                >
                  💳 Donate via PayPal
                </a>
              </div>
            </div>
            
            <div style={{
              background: 'linear-gradient(45deg, #f0f4fc, #e3f2fd)',
              borderRadius: '15px',
              padding: '30px',
              border: '1px solid #0d6efd'
            }}>
              <p style={{ 
                margin: 0,
                fontSize: '1.1rem',
                color: '#555',
                lineHeight: '1.6'
              }}>
                <strong>Note:</strong> Even $1 helps cover domain and hosting costs. 
                Your support keeps this resource free for thousands of students.
              </p>
            </div>
          </div>
        </div>


        {/* Team Section */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h2 style={{ 
            color: '#0d6efd', 
            fontSize: '2.5rem',
            marginBottom: '40px',
            fontWeight: '700'
          }}>
            👥 Meet the Creator
          </h2>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '40px',
            flexWrap: 'wrap',
            marginBottom: '30px'
          }}>
            <div style={{
              textAlign: 'center',
              minWidth: '200px'
            }}>
              <div style={{ 
                fontSize: '5rem', 
                marginBottom: '20px',
                color: '#0d6efd'
              }}>
                👩‍🎓
              </div>
              <h3 style={{ 
                color: '#0d6efd', 
                marginBottom: '10px',
                fontSize: '1.5rem'
              }}>
                The Aspiring Medical Student
              </h3>
              <p style={{ 
                fontSize: '1.1rem',
                color: '#555',
                margin: 0,
                lineHeight: '1.6'
              }}>
                Built MedEd.ng with her computer skills and the help of her mentor
              </p>
            </div>
          </div>
          
          <div style={{
            background: '#f8f9ff',
            borderRadius: '15px',
            padding: '25px',
            margin: '30px 0',
            border: '1px solid #0d6efd'
          }}>
            <p style={{ 
              margin: 0,
              fontSize: '1.1rem',
              color: '#555',
              lineHeight: '1.7'
            }}>
              <strong>Special Thanks:</strong> This project was made possible through the guidance of 
              <em> Mr Suhaib Yola</em>, who supported the development of this educational platform. 
              The content draws from trusted sources including <strong>WHO</strong>, <strong>NCDC</strong>, and <strong>UNICEF</strong> protocols.
            </p>
          </div>
        </div>


{/* STUDENT SUCCESS STORIES SECTION - ADD THIS HERE */}
  <div style={{
    background: '#f8f9ff',
    border: '1px solid #0d6efd',
    borderRadius: '15px',
    padding: '30px',
    margin: '30px 0'
  }}>
    <h3 style={{ color: '#0d6efd', marginBottom: '20px' }}>🌟 Student Success Stories</h3>
    <div style={{
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>
      <div style={{ flex: 1, minWidth: '200px' }}>
        <p style={{ marginBottom: '10px' }}>
          <strong><h4>Adeyemi O.</h4></strong> - "MedEd.ng helped me pass my finals!"
        </p>
        <p style={{ fontSize: '1.0rem', color: '#666' }}>
          "The anatomy resources were perfect for my exam prep."
        </p>
      </div>
      <div style={{ flex: 1, minWidth: '200px' }}>
        <p style={{ marginBottom: '10px' }}>
          <strong><h4>Chika M.</h4></strong> - "Best free resource I've found!"
        </p>
        <p style={{ fontSize: '1.0rem', color: '#666' }}>
          "The self-assessment quizzes really helped me identify weak areas."
        </p>
      </div>
    </div>
  </div>

        {/* Footer Note */}
        <div style={{
          textAlign: 'center',
          marginTop: '50px',
          padding: '40px',
          borderTop: '1px solid rgba(0,0,0,0.1)'
        }}>
          <p style={{ 
            fontSize: '1.4rem',
            color: '#0d6efd',
            marginBottom: '20px',
            fontWeight: '700'
          }}>
            <strong>MedEd.ng</strong> - Free medical education for all students
          </p>
          <p style={{ 
            fontSize: '1.1rem',
            color: '#666',
            margin: 0,
            lineHeight: '1.6'
          }}>
            &copy; {new Date().getFullYear()} MedEd.ng | Built with ❤️ by an aspiring medical student for Nigerian and African healthcare learners
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;