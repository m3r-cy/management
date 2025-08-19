import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonChildHealth() {
  return (
    <LessonTemplate 
      title="Child Health (UNICEF)" 
      source="UNICEF Nigeria - Child Survival and Development"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/childhealth/child.jpeg"
          alt="Child Health"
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
          Figure 1: Child Health and Nutrition
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        NEONATAL AND INFANT CARE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        The first 28 days of life (neonatal period) are the most vulnerable. Leading causes of death include prematurity, birth complications, and infections. UNICEF promotes skilled birth attendance, early breastfeeding, and warmth to improve survival rates.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        IMMUNIZATION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        Vaccines prevent diseases like polio, measles, and tetanus. Nigeria has made progress in polio eradication, but challenges remain in rural areas. UNICEF works with the government to deliver vaccines through outreach programs and cold chain systems.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        NUTRITION AND GROWTH
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        Malnutrition contributes to nearly half of all child deaths. Stunting, wasting, and micronutrient deficiencies impair development. Exclusive breastfeeding for the first 6 months and timely introduction of complementary foods are critical. UNICEF supports nutrition education and supplementation programs.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        COMMON CHILDHOOD ILLNESSESS
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        Diarrhea, pneumonia, malaria, and measles are major killers. The Integrated Management of Childhood Illness (IMCI) strategy trains health workers to diagnose and treat these conditions at the community level. Oral rehydration therapy (ORT) is emphasized for diarrhea.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        MATERNAL HEALTH AND CHILD SURVIVAL
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        A mother's health directly affects her child. Prenatal care, safe delivery, and postnatal support reduce risks. UNICEF advocates for antenatal visits, iron supplementation, and tetanus vaccination for pregnant women.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#6f42c1', 
        borderBottom: '3px solid #6f42c1', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        COMMUNITY-BASED INTERVENTION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#6f42c1'
        }}></div>
      </h2>
      <p>
        <h3>
        Community health workers play a vital role in education, early detection, and referral. UNICEF supports training and supply distribution to improve access in remote areas. Mobile clinics and outreach teams bring care closer to families.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #6f42c1',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This content is adapted from UNICEF Nigeria's child health programs and WHO guidelines.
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
          href="/lesson-infectious"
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
          href="/lesson-public-health"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#6f42c1',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(111, 66, 193, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#5a32a3'}
          onMouseOut={(e) => e.target.style.background = '#6f42c1'}
        >
          Next Lesson: Public Health →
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

export default LessonChildHealth;