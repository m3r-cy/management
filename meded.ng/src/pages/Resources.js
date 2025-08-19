import React from 'react';

function Resources() {
  // 20+ Real downloadable resources
  const staticResources = [
    {
      id: 1,
      title: "Anatomy Flashcards",
      desc: "Printable flashcards covering bones, muscles, and organs.",
      filename: "anatomy-flashcards.pdf",
      link: "/pdfs/anatomyflashcards.pdf",
      recommended: true,
      category: "Anatomy"
    },
    {
      id: 2,
      title: "Pharmacology Mnemonics",
      desc: "Memory aids for drug classes and side effects.",
      filename: "pharmacology-mnemonics.pdf",
      link: "/pdfs/pharmacologymnemonics.pdf",
      recommended: true,
      category: "Pharmacology"
    },
    {
      id: 3,
      title: "Cardiovascular System Guide",
      desc: "Complete guide to heart anatomy and physiology.",
      filename: "cardiovascular-guide.pdf",
      link: "/pdfs/cardiovascularguide.pdf",
      recommended: true,
      category: "Cardiovascular"
    },
    {
      id: 4,
      title: "Child Health Essentials",
      desc: "Pediatric care, immunization, and nutrition guide.",
      filename: "child-health-guide.pdf",
      link: "/pdfs/childhealthguide.pdf",
      recommended: true,
      category: "Child Health"
    },
    {
      id: 5,
      title: "Infectious Diseases Handbook",
      desc: "Common infections, prevention, and treatment protocols.",
      filename: "infectious-diseases.pdf",
      link: "/pdfs/infectiousdiseases.pdf",
      recommended: true,
      category: "Infectious Diseases"
    },
    {
      id: 6,
      title: "Public Health Principles",
      desc: "Epidemiology, prevention, and community health strategies.",
      filename: "public-health.pdf",
      link: "/pdfs/public health.pdf",
      recommended: true,
      category: "Public Health"
    },
    {
      id: 7,
      title: "Respiratory System Notes",
      desc: "Lungs, breathing mechanics, and common disorders.",
      filename: "respiratory-notes.pdf",
      link: "/pdfs/respiratorynotes.pdf",
      recommended: true,
      category: "Respiratory"
    },
    {
      id: 8,
      title: "Emergency Medicine Quick Reference",
      desc: "Life-saving procedures and protocols.",
      filename: "emergency-reference.pdf",
      link: "/pdfs/emergencymedicinequickreference.pdf",
      recommended: true,
      category: "Emergency"
    },
    {
      id: 9,
      title: "Neuroanatomy Study Guide",
      desc: "Brain structures, cranial nerves, and pathways.",
      filename: "neuroanatomy-guide.pdf",
      link: "/pdfs/neuroanatomy guide.pdf",
      recommended: false,
      category: "Neurology"
    },
    {
      id: 10,
      title: "Endocrinology Basics",
      desc: "Hormones, glands, and metabolic disorders.",
      filename: "endocrinology-basics.pdf",
      link: "/pdfs/endocrinology basics.pdf",
      recommended: true,
      category: "Endocrinology"
    },
    {
      id: 11,
      title: "Renal Physiology Notes",
      desc: "Kidney function, fluid balance, and electrolytes.",
      filename: "renal-physiology.pdf",
      link: "/pdfs/renal physiology.pdf",
      recommended: false,
      category: "Renal"
    },
    {
      id: 12,
      title: "Gastrointestinal System Guide",
      desc: "Digestive tract anatomy and common conditions.",
      filename: "gastrointestinal-guide.pdf",
      link: "/pdfs/gastrointestinal tract.pdf",
      recommended: true,
      category: "Gastroenterology"
    },
    {
      id: 13,
      title: "Hematology Fundamentals",
      desc: "Blood cells, clotting, and blood disorders.",
      filename: "hematology-basics.pdf",
      link: "/pdfs/hematology fundamental.pdf",
      recommended: true,
      category: "Hematology"
    },
    {
      id: 14,
      title: "Immunology Facts",
      desc: "Immune system, vaccines, and autoimmune diseases.",
      filename: "immunology-facts.pdf",
      link: "/pdfs/immunology facts.pdf",
      recommended: false,
      category: "Immunology"
    },
    {
      id: 15,
      title: "Microbiology Cheat Sheet",
      desc: "Bacteria, viruses, fungi, and antimicrobial agents.",
      filename: "microbiology-cheat-sheet.pdf",
      link: "/pdfs/microbiology cheatsheet.pdf",
      recommended: false,
      category: "Microbiology"
    },
    {
      id: 16,
      title: "Pathology Overview",
      desc: "Disease mechanisms and cellular pathology.",
      filename: "pathology-overview.pdf",
      link: "/pdfs/pathology-overview.pdf",
      recommended: true,
      category: "Pathology"
    },
    {
      id: 17,
      title: "Radiology Basics",
      desc: "X-ray, CT, MRI, and imaging interpretation.",
      filename: "radiology-basics.pdf",
      link: "/pdfs/Radiology basics.pdf",
      recommended: false,
      category: "Radiology"
    },
    {
      id: 18,
      title: "Surgery Essentials",
      desc: "Pre-op, intra-op, and post-op care principles.",
      filename: "surgery-essentials.pdf",
      link: "/pdfs/surgery essentials.pdf",
      recommended: true,
      category: "Surgery"
    },
    {
      id: 19,
      title: "Psychiatry Notes",
      desc: "Mental health disorders and treatment approaches.",
      filename: "psychiatry-notes.pdf",
      link: "/pdfs/psychiatry guides.pdf",
      recommended: false,
      category: "Psychiatry"
    },
    {
      id: 20,
      title: "Dermatology Guide",
      desc: "Skin conditions, rashes, and dermatological treatments.",
      filename: "dermatology-guide.pdf",
      link: "/pdfs/dermatology guide.pdf",
      recommended: true,
      category: "Dermatology"
    },
    {
      id: 21,
      title: "Ophthalmology Basics",
      desc: "Eye anatomy, common conditions, and treatments.",
      filename: "ophthalmology-basics.pdf",
      link: "/pdfs/ophthalmology basics.pdf",
      recommended: false,
      category: "Ophthalmology"
    },
    {
      id: 22,
      title: "Orthopedics Reference",
      desc: "Bone fractures, joint disorders, and musculoskeletal care.",
      filename: "orthopedics-reference.pdf",
      link: "/pdfs/orthopedic reference.pdf",
      recommended: false,
      category: "Orthopedics"
    }
  ];

  // Filter recommended resources
  const recommendedResources = staticResources.filter(res => res.recommended);
  const allResources = staticResources;

  return (
    <div style={{ 
      padding: '60px 0',
      background: '#f9f9f9',
      color: '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
        <h1 style={{ 
          textAlign: 'center', 
          color: '#0d6efd', 
          marginBottom: '20px',
          fontSize: '2.8rem',
          fontWeight: '800'
        }}>
          📚 Study Resources
        </h1>
        
        <p style={{ 
          textAlign: 'center', 
          marginBottom: '50px',
          fontSize: '1.3rem',
          color: '#555',
          maxWidth: '800px',
          margin: '0 auto 50px',
          lineHeight: '1.6'
        }}>
          Downloadable PDFs, study guides, and educational materials for medical students
        </p>


{/* STUDY TIPS SECTION - ADD THIS HERE */}
<div style={{
  background: '#f8f9ff',
  border: '1px solid #0d6efd',
  borderRadius: '15px',
  padding: '25px',
  margin: '30px 0'
}}>
  <h3 style={{ color: '#0d6efd', marginBottom: '15px' }}>📚 Study Tips</h3>
  <ul style={{ 
    listStyle: 'none', 
    padding: 0,
    lineHeight: '1.8'
  }}>
    <li><h3>✅ Review notes daily</h3></li>
    <li><h3>✅ Practice with past exams</h3></li>
    <li><h3>✅ Create flashcards</h3></li>
    <li><h3>✅ Join study groups</h3></li>
    <li><h3>✅ Take regular breaks</h3></li>
  </ul>
</div>

{/* Resources Grid - This is where your existing resource cards start */}
<div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '20px'
}}>

</div>

        {/* Recommended Section */}
        {recommendedResources.length > 0 && (
          <div style={{
            marginBottom: '50px'
          }}>
            <h2 style={{ 
              color: '#0d6efd', 
              marginBottom: '30px',
              fontSize: '2.2rem',
              fontWeight: '700',
              textAlign: 'center',
              position: 'relative'
            }}>
              ⭐ Recommended Resources
              <div style={{
                width: '80px',
                height: '4px',
                background: '#ffc107',
                margin: '15px auto 0',
                borderRadius: '2px'
              }}></div>
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px'
            }}>
              {recommendedResources.map((res) => (
                <div key={res.id} style={{
                  background: 'white',
                  borderRadius: '18px',
                  padding: '30px',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  transform: 'translateY(0)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-8px)';
                  e.target.style.boxShadow = '0 18px 40px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
                }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #ffc107, #ff6b35)',
                    zIndex: 1
                  }}></div>
                  
                  <div style={{
                    fontSize: '3rem',
                    marginBottom: '20px',
                    textAlign: 'center',
                    color: '#ffc107'
                  }}>
                    ⭐
                  </div>
                  
                  <h3 style={{ 
                    color: '#0d6efd', 
                    marginBottom: '15px',
                    fontSize: '1.6rem',
                    fontWeight: '700'
                  }}>
                    {res.title}
                  </h3>
                  <p style={{ 
                    color: '#555',
                    marginBottom: '25px',
                    fontSize: '1.1rem',
                    lineHeight: '1.6'
                  }}>
                    {res.desc}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '25px'
                  }}>
                    <div style={{
                      background: '#f0f4fc',
                      padding: '6px 15px',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      color: '#0d6efd',
                      fontWeight: '600'
                    }}>
                      {res.category}
                    </div>
                  </div>
                  
                  <a
                    href={res.link}
                    download={res.filename}
                    target={res.link.startsWith('http') ? '_blank' : '_self'}
                    rel={res.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    style={{
                      width: '100%',
                      padding: '15px',
                      background: 'linear-gradient(45deg, #0d6efd, #0056b3)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'inline-block',
                      transition: 'all 0.3s',
                      fontSize: '1.1rem',
                      boxShadow: '0 6px 15px rgba(13, 110, 253, 0.3)'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = 'linear-gradient(45deg, #0056b3, #004080)';
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 8px 20px rgba(13, 110, 253, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = 'linear-gradient(45deg, #0d6efd, #0056b3)';
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 6px 15px rgba(13, 110, 253, 0.3)';
                    }}
                  >
                    {res.link.startsWith('http') ? 'View Online' : '📥 Download PDF'}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Resources Section */}
        <div>
          <h2 style={{ 
            color: '#0d6efd', 
            marginBottom: '30px',
            fontSize: '2.2rem',
            fontWeight: '700',
            textAlign: 'center',
            position: 'relative'
          }}>
            All Resources
            <div style={{
              width: '80px',
              height: '4px',
              background: '#0d6efd',
              margin: '15px auto 0',
              borderRadius: '2px'
            }}></div>
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px'
          }}>
            {allResources.map((res) => (
              <div key={res.id} style={{
                background: 'white',
                borderRadius: '15px',
                padding: '25px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                border: '1px solid rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    color: '#0d6efd', 
                    margin: '0 0 15px',
                    fontSize: '1.4rem',
                    fontWeight: '700'
                  }}>
                    {res.title}
                  </h3>
                  <p style={{ 
                    color: '#555',
                    marginBottom: '20px',
                    fontSize: '1rem',
                    lineHeight: '1.6'
                  }}>
                    {res.desc}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '20px'
                  }}>
                    <div style={{
                      background: '#f0f4fc',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      color: '#0d6efd'
                    }}>
                      {res.category}
                    </div>
                    {res.recommended && (
                      <div style={{
                        background: 'linear-gradient(45deg, #51cf66, #40c057)',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '600'
                      }}>
                        ⭐ Recommended
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <a
                    href={res.link}
                    download={res.filename}
                    target={res.link.startsWith('http') ? '_blank' : '_self'}
                    rel={res.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    style={{
                      width: '100%',
                      padding: '15px',
                      background: '#f0f4fc',
                      color: '#0d6efd',
                      border: '2px solid #0d6efd',
                      borderRadius: '10px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'inline-block',
                      transition: 'all 0.3s',
                      fontSize: '1.1rem'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#0d6efd';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#f0f4fc';
                      e.target.style.color = '#0d6efd';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    {res.link.startsWith('http') ? 'View Online' : '📥 Download PDF'}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '35px',
          marginTop: '60px',
          boxShadow: '0 12px 35px rgba(0,0,0,0.1)',
          border: '1px solid rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#0d6efd', marginBottom: '20px', fontSize: '1.8rem' }}>
            📚 Free Educational Resources
          </h3>
          <p style={{ 
            color: '#555',
            marginBottom: '25px',
            fontSize: '1.2rem',
            lineHeight: '1.6'
          }}>
            All PDFs are free for educational use. No registration required.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '25px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              background: '#f0f4fc',
              padding: '12px 25px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              ✅ No ads
            </div>
            <div style={{
              background: '#f0f4fc',
              padding: '12px 25px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              ✅ No registration
            </div>
            <div style={{
              background: '#f0f4fc',
              padding: '12px 25px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              ✅ Free forever
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resources;