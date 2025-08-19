import React from 'react';
import LessonTemplate from './LessonTemplate';

function LessonAnatomy() {
  return (
    <LessonTemplate 
      title="Anatomy & Physiology" 
      source="World Health Organization (WHO) - Human Body Systems"
    >
      {/* Main Diagram */}
      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <img
          src="/images/anatomy/skeletal.jpeg"
          alt="Skeletal System Diagram"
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
          Figure 1: Human Skeletal System
        </p>
      </div>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        OVERVIEW OF HUMAN ANATOMY
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        Anatomy is the study of the structure of the human body, while physiology focuses on how these structures function. Together, they form the foundation of medical science. The human body is composed of 11 major organ systems, each with specialized organs and tissues that work in harmony to maintain life.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE SKELETAL SYSTEM
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        The skeletal system provides structural support, protects internal organs, and enables movement in conjunction with the muscular system. It consists of 206 bones in the adult human body, divided into the axial skeleton (skull, vertebral column, rib cage) and the appendicular skeleton (limbs and girdles). Bone tissue is dynamic, undergoing constant remodeling through the actions of osteoblasts and osteoclasts.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE MUSCULAR SYSTEM
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        There are three types of muscle tissue: skeletal, cardiac, and smooth. Skeletal muscles are attached to bones and responsible for voluntary movement. Cardiac muscle is found only in the heart and contracts rhythmically to pump blood. Smooth muscle lines internal organs such as the intestines and blood vessels, controlling involuntary movements like peristalsis and vasoconstriction.
        </h3>    
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE NERVOUS SYSTEM
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        The nervous system is the body's communication network, divided into the central nervous system (brain and spinal cord) and the peripheral nervous system (nerves and ganglia). Neurons are the functional units that transmit electrical and chemical signals. The brain processes sensory input, controls motor output, and governs cognition and emotion.
        </h3>
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        THE ENDOCRINE SYSTEM
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        This system regulates bodily functions through hormones secreted by glands such as the pituitary, thyroid, adrenal, and pancreas. Hormones travel through the bloodstream to target organs, influencing metabolism, growth, reproduction, and mood. Insulin and glucagon, produced by the pancreas, are critical for blood glucose regulation.
        </h3>    
      </p>

      {/* Styled Heading */}
      <h2 style={{ 
        color: '#0d6efd', 
        borderBottom: '3px solid #0d6efd', 
        paddingBottom: '12px',
        marginTop: '40px',
        fontSize: '2.2rem',
        fontWeight: '700',
        position: 'relative'
      }}>
        HOMEOSTASIS AND INTEGRATION
        <div style={{
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          width: '60px',
          height: '3px',
          background: '#0d6efd'
        }}></div>
      </h2>
      <p>
        <h3>
        The body maintains internal stability through homeostasis, a process regulated by feedback mechanisms. For example, when body temperature rises, the hypothalamus triggers sweating and vasodilation to cool the body. Disruption of homeostasis leads to disease. According to WHO, understanding physiology is essential for diagnosing and treating medical conditions.
        </h3>
      </p>

      <div style={{
        background: '#f8f9ff',
        border: '1px solid #0d6efd',
        borderRadius: '12px',
        padding: '20px',
        margin: '30px 0',
        fontSize: '1rem'
      }}>
        <strong>Note:</strong> This lesson is based on WHO and NCDC training modules for healthcare workers.
      </div>

      {/* Next Lesson Button */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        marginTop: '50px',
        paddingTop: '30px',
        borderTop: '1px solid #eee'
      }}>
        <a
          href="/lesson-cardiovascular"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: '#0d6efd',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.2rem',
            boxShadow: '0 4px 15px rgba(13, 110, 253, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#0056b3'}
          onMouseOut={(e) => e.target.style.background = '#0d6efd'}
        >
          Next Lesson: Cardiovascular System →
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

export default LessonAnatomy;