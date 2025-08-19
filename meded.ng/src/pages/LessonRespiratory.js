import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonRespiratory() {
  return (
    <LessonTemplate 
      title="Respiratory System" 
      source="Nigeria Centre for Disease Control (NCDC) - Respiratory Infections"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/respiratory/lungs.jpeg"
          alt="Respiratory System"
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
          Figure 1: Human Respiratory System
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        STRUCTURE OF THE RESPIRATORY SYSTEM 
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        The respiratory system facilitates gas exchange between the body and the environment. It includes the nasal cavity, pharynx, larynx, trachea, bronchi, and lungs. The primary function is to deliver oxygen to the bloodstream and remove carbon dioxide, a waste product of cellular metabolism.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE MECHANICS OF BREATHING
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        Breathing involves inspiration and expiration. During inspiration, the diaphragm contracts and moves downward, increasing thoracic volume and drawing air into the lungs. Expiration is usually passive, with the diaphragm relaxing and thoracic volume decreasing. In forced breathing, accessory muscles assist in moving air.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        GAS EXCHANGE IN THE ALVEOLI
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        Gas exchange occurs in tiny air sacs called alveoli, surrounded by capillaries. Oxygen diffuses from the alveoli into the blood, binding to hemoglobin in red blood cells. Carbon dioxide diffuses from the blood into the alveoli to be exhaled. This process is governed by partial pressure gradients.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        COMMON RESPIRATORY DISEASES
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        Major respiratory conditions include asthma, chronic obstructive pulmonary disease (COPD), pneumonia, and tuberculosis. In Nigeria, lower respiratory infections are a leading cause of child mortality. The NCDC emphasizes early diagnosis, vaccination (e.g., pneumococcal), and indoor air quality improvement.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        ROLE OF PUBLIC HEALTH
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        UNICEF supports respiratory health through immunization programs and nutrition initiatives to strengthen children's immune systems. The WHO promotes tobacco control and clean cooking fuels to reduce chronic lung disease. Community health workers are trained to recognize early signs of respiratory distress.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#28a745', 
        borderBottom: '3px solid #28a745', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        PREVENTION AND EDUCATION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#28a745'
        }}></div>
      </h2>
      <p>
        <h3>
        Preventive strategies include hand hygiene, mask use during outbreaks, and avoiding crowded spaces during flu season. Public education campaigns by the NCDC have improved awareness of TB symptoms and treatment adherence. Early intervention reduces complications and transmission.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #28a745',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This content is adapted from NCDC respiratory health guidelines and WHO global action plans.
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
          href="/lesson-cardiovascular"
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
          href="/lesson-infectious"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#218838'}
          onMouseOut={(e) => e.target.style.background = '#28a745'}
        >
          Next Lesson: Infectious Diseases →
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

export default LessonRespiratory;