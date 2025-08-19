import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonInfectious() {
  return (
    <LessonTemplate 
      title="Infectious Diseases" 
      source="Nigeria Centre for Disease Control (NCDC) - Infection Prevention"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/infectious/patho.jpeg"
          alt="Infectious Diseases"
          style={{
            width: '40%',
            height: 'auto',
            borderRadius: '12px',
            margin: '20px 0',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: '1px solid #ddd'
          }}
        />
        <p style={{
          marginTop: '10px',
          fontSize: '0.9rem',
          color: '#666',
          fontStyle: 'italic'
        }}>
          Figure 1: Pathogens and Immune Response
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        TYPES OF PATHOGENS
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        Infectious diseases are caused by microorganisms such as bacteria, viruses, fungi, and parasites. Bacteria like <em>Mycobacterium tuberculosis</em> cause TB, while viruses like HIV and hepatitis B attack immune and liver cells. Fungi can cause skin and systemic infections, especially in immunocompromised individuals.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        TRANSMISSION ROUTES
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        Pathogens spread through direct contact, airborne droplets, contaminated food/water, vectors (e.g., mosquitoes), and fomites. In Nigeria, poor sanitation and overcrowding increase the risk of cholera and measles outbreaks. The NCDC monitors disease patterns and implements containment strategies.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE IMMUNE RESPONSE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        The body defends against infections through innate and adaptive immunity. Innate immunity includes barriers like skin and mucous membranes, and cells like macrophages. Adaptive immunity involves T and B lymphocytes that provide targeted, long-lasting protection through memory cells.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        VACCINATION AND PREVENTION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        Vaccines train the immune system to recognize pathogens without causing disease. The Expanded Programme on Immunization (EPI) in Nigeria includes vaccines for polio, measles, diphtheria, and HPV. UNICEF supports cold chain logistics and community outreach to improve coverage.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        ANTIBIOTIC RESISTANCE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        Misuse of antibiotics has led to resistant strains like MRSA and drug-resistant TB. The WHO warns that antibiotic resistance is a global health crisis. The NCDC promotes antimicrobial stewardship and infection control in hospitals to reduce spread.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#ffc107', 
        borderBottom: '3px solid #ffc107', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        PUBLIC HEALTH RESPONSE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#ffc107'
        }}></div>
      </h2>
      <p>
        <h3>
        Effective control requires surveillance, rapid diagnosis, isolation, contact tracing, and public education. During the Ebola outbreak, Nigeria's success in containment was attributed to swift action by the NCDC and trained health workers.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #ffc107',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This lesson is based on NCDC infection control protocols and WHO global health alerts.
      </div>

      {/* Previous & Next Buttons */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '50px',
        paddingTop: '30px',
        borderTop: '1px solid #eee'
      }}>
        <a
          href="/lesson-respiratory"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(108, 117, 125, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#545b62'}
          onMouseOut={(e) => e.target.style.background = '#6c757d'}
        >
          ← Previous Lesson
        </a>
        <a
          href="/lesson-child-health"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#ffc107',
            color: 'black',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#e0a800'}
          onMouseOut={(e) => e.target.style.background = '#ffc107'}
        >
          Next Lesson: Child Health →
        </a>
      </div>

{/* Back to Courses Button */}
<div style={{
  display: 'flex',
  justifyContent: 'center',
  marginTop: '50px',
  paddingTop: '30px',
  borderTop: '1px solid #eee'
}}>
  <a
    href="/courses"
    style={{
      display: 'inline-block',
      padding: '15px 35px',
      background: '#6c757d',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '1.2rem',
      boxShadow: '0 4px 15px rgba(108, 117, 125, 0.3)',
      transition: 'all 0.3s'
    }}
    onMouseOver={(e) => e.target.style.background = '#545b62'}
    onMouseOut={(e) => e.target.style.background = '#6c757d'}
  >
    ← Back to Courses
  </a>
</div>

    </LessonTemplate>
  );
}

export default LessonInfectious;