import React, { useState, useEffect } from 'react';

function Home() {
  const faqs = [
    { q: "What is homeostasis?", a: "The body's way of maintaining internal balance." },
    { q: "How many bones are in the adult body?", a: "206 bones." },
    { q: "What does the liver do?", a: "Filters blood, makes bile, and processes nutrients." },
    { q: "What is the function of red blood cells?", a: "To carry oxygen from the lungs to the body." },
    { q: "What is the largest organ in the body?", a: "The skin." }
  ];

  const [currentFAQ, setCurrentFAQ] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFAQ((prev) => (prev + 1) % faqs.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [faqs.length]);

  return (
    <div style={{
      height: '80vh',
      backgroundImage: 'url(/images/hero1.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      position: 'relative',
      color: 'white'
    }}>
      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)'
      }}></div>

      {/* Content */}
      <div className="container" style={{
        position: 'relative',
        zIndex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{
          fontSize: '5rem',
          fontWeight: 'normal',
          margin: '10px 0',
          fontFamily: 'Bebas Neue, sans-serif',
          textShadow: '0 4px 15px rgba(0,0,0,0.7)',
          letterSpacing: '3px',
          lineHeight: '1'
        }}>
          MedEd.ng
        </h1>

        <p style={{
          fontSize: '1.5rem',
          marginBottom: '20px',
          color: '#cce5ff',
          textShadow: '0 1px 5px rgba(0,0,0,0.5)'
        }}>
          Empowering Medical Minds
        </p>

        {/* FAQRotator – No Box */}
        <div style={{
          marginTop: '40px',
          color: 'white',
          fontSize: '1.3rem',
          lineHeight: '1.6',
          textShadow: '0 2px 8px rgba(0,0,0,0.6)'
        }}>
          <p style={{ margin: '10px 0', fontWeight: '300' }}>
            ❓ <em>{faqs[currentFAQ].q}</em>
          </p>
          <p style={{ margin: '10px 0', color: '#80d0ff' }}>
            ✅ {faqs[currentFAQ].a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;