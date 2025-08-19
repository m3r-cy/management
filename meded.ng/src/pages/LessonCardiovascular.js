import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonCardiovascular() {
  return (
    <LessonTemplate 
      title="Cardiovascular System" 
      source="World Health Organization (WHO) - Cardiovascular Disease Prevention"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/cardiovascular/heartana.jpeg"
          alt="Heart Anatomy"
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
          Figure 1: Human Heart Anatomy
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        STRUCTURE OF THE CARDIOVASCULAR SYSTEM
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        The cardiovascular system, also known as the circulatory system, is responsible for transporting blood, oxygen, nutrients, and waste products throughout the body. It consists of three main components: the heart, blood vessels, and blood. The heart acts as a muscular pump that propels blood through a network of arteries, veins, and capillaries.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE HEART: ANATOMY AND FUNCTION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        The human heart is a fist-sized organ located in the thoracic cavity, slightly left of the center. It has four chambers: two atria (upper chambers) and two ventricles (lower chambers). The right side of the heart receives deoxygenated blood from the body and pumps it to the lungs for oxygenation. The left side receives oxygen-rich blood from the lungs and pumps it to the rest of the body through the aorta.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        BLOOD VESSELS: ARTERIES, VEINS, AND CAPILLARIES
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        Arteries carry blood away from the heart under high pressure. The walls of arteries are thick and muscular to withstand this pressure. The largest artery is the aorta, which branches into smaller arteries and arterioles. Capillaries are tiny vessels where gas and nutrient exchange occurs between blood and tissues. Veins return deoxygenated blood to the heart and have thinner walls and one-way valves to prevent backflow.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        CARDIAC CYCLE AND BLOOD PRESSURE
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        The cardiac cycle refers to the sequence of events in one heartbeat, including systole (contraction) and diastole (relaxation). Blood pressure is the force exerted by circulating blood on the walls of blood vessels. It is measured as systolic over diastolic pressure (e.g., 120/80 mmHg). Hypertension (high blood pressure) is a major risk factor for heart disease and stroke.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        COMMON CARDIOVASCULAR DISEASES
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        Cardiovascular diseases (CVDs) are the leading cause of death globally. Major types include coronary artery disease, heart failure, arrhythmias, and congenital heart defects. Risk factors include smoking, poor diet, physical inactivity, obesity, and genetic predisposition. According to the World Health Organization, over 17 million deaths occur annually due to CVDs, many of which are preventable through lifestyle changes and early detection.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#dc3545', 
        borderBottom: '3px solid #dc3545', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        PREVENTION AND PUBLIC HEALTH STRATEGIES
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#dc3545'
        }}></div>
      </h2>
      <p>
        <h3>
        Preventive measures include regular physical activity, a balanced diet low in salt and saturated fats, tobacco cessation, and routine health screenings. In Nigeria, the Nigeria Centre for Disease Control (NCDC) promotes community-based programs to raise awareness about heart health. UNICEF supports maternal and child cardiovascular screening in underserved areas to reduce long-term complications.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #dc3545',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This lesson is based on WHO guidelines for cardiovascular disease prevention and NCDC public health education modules.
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
          href="/lesson-anatomy"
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
          href="/lesson-respiratory"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#c82333'}
          onMouseOut={(e) => e.target.style.background = '#dc3545'}
        >
          Next Lesson: Respiratory System →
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

export default LessonCardiovascular;