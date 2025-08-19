import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonPublicHealth() {
  return (
    <LessonTemplate 
      title="Public Health (WHO)" 
      source="World Health Organization - Public Health Principles"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/publichealth/publichealth.png"
          alt="Public Health"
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
          Figure 1: Public Health and Epidemiology
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        What is Public Health?
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Public health focuses on preventing disease, prolonging life, and promoting health through organized community efforts. Unlike clinical medicine, which treats individuals, public health addresses populations through policy, education, and environmental changes.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        EPIDEMIOLOGY AND DISEASE SURVEILLANCE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Epidemiology is the study of disease patterns in populations. Measures like incidence, prevalence, and mortality rates help identify outbreaks and risk factors. The WHO supports global surveillance networks to detect threats like Ebola and COVID-19 early.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        HEALTH PROMOTION AND EDUCATION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Public health campaigns educate communities about hygiene, nutrition, vaccination, and disease prevention. In Nigeria, radio and SMS messaging are used to reach rural populations. The NCDC runs awareness programs on HIV, TB, and malaria.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        ENVIRONMENTAL HEALTH
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Clean water, sanitation, air quality, and waste management are critical. Contaminated water causes cholera and typhoid. UNICEF and WHO support borehole drilling, latrine construction, and pollution control to reduce environmental risks.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        HEALTH POLICY AND EQUITY
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Public health aims to reduce health disparities. Marginalized groups often lack access to care. Policies should ensure equitable distribution of resources. The WHO's "Health for All" vision guides national strategies.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#17a2b8', 
        borderBottom: '3px solid #17a2b8', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        EMERGENCY PREPAREDNESS
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#17a2b8'
        }}></div>
      </h2>
      <p>
        <h3>
        Pandemics, natural disasters, and conflicts require coordinated response. Nigeria's National Emergency Operations Centre (NEOC) coordinates outbreak response. Training, stockpiling supplies, and public communication are key.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #17a2b8',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This lesson is based on WHO public health frameworks and NCDC emergency response protocols.
      </div>

      {/* Previous Button Only */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-start',
        marginTop: '50px',
        paddingTop: '30px',
        borderTop: '1px solid #eee'
      }}>
        <a
          href="/lesson-child-health"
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

export default LessonPublicHealth;