import React, { useState } from 'react';

function SelfAssessment() {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showCorrections, setShowCorrections] = useState(false);

  // All quizzes with explanations for ALL TOPICS
  const quizzes = {
    anatomy: {
      title: "Anatomy & Physiology",
      questions: [
        { 
          id: 1,
          q: "How many bones are in the adult human body?", 
          options: ["198", "206", "212"], 
          correct: 1,
          explanation: "The adult human body has 206 bones. Babies are born with about 270 bones, but many fuse together as we grow."
        },
        { 
          id: 2,
          q: "Which organ produces insulin?", 
          options: ["Liver", "Pancreas", "Kidney"], 
          correct: 1,
          explanation: "The pancreas produces insulin in the beta cells of the islets of Langerhans. Insulin regulates blood glucose levels."
        },
        { 
          id: 3,
          q: "What is the main function of red blood cells?", 
          options: ["Fight infection", "Carry oxygen", "Clot blood"], 
          correct: 1,
          explanation: "Red blood cells (erythrocytes) contain hemoglobin which binds to oxygen and carries it from the lungs to tissues throughout the body."
        },
        { 
          id: 4,
          q: "Which system does the thyroid gland belong to?", 
          options: ["Nervous", "Digestive", "Endocrine"], 
          correct: 2,
          explanation: "The thyroid gland is part of the endocrine system, which produces hormones that regulate metabolism, growth, and development."
        },
        { 
          id: 5,
          q: "What is homeostasis?", 
          options: ["Cell division", "Internal balance", "Muscle contraction"], 
          correct: 1,
          explanation: "Homeostasis is the body's ability to maintain a stable internal environment despite changes in external conditions."
        }
      ]
    },
    cardiovascular: {
      title: "Cardiovascular System",
      questions: [
        { 
          id: 1,
          q: "What is the main function of the heart?", 
          options: ["Filter blood", "Pump blood", "Produce hormones"], 
          correct: 1,
          explanation: "The heart's primary function is to pump blood throughout the body via the circulatory system."
        },
        { 
          id: 2,
          q: "Which vessel carries blood away from the heart?", 
          options: ["Vein", "Capillary", "Artery"], 
          correct: 2,
          explanation: "Arteries carry oxygenated blood away from the heart to the body. Veins return deoxygenated blood to the heart."
        },
        { 
          id: 3,
          q: "What is hypertension?", 
          options: ["Low blood pressure", "High blood pressure", "Fast heart rate"], 
          correct: 1,
          explanation: "Hypertension means high blood pressure, typically defined as 140/90 mmHg or higher."
        },
        { 
          id: 4,
          q: "Which chamber pumps blood to the lungs?", 
          options: ["Right ventricle", "Left ventricle", "Left atrium"], 
          correct: 0,
          explanation: "The right ventricle pumps deoxygenated blood to the lungs via the pulmonary artery for oxygenation."
        },
        { 
          id: 5,
          q: "What does ECG measure?", 
          options: ["Brain waves", "Heart rhythm", "Lung capacity"], 
          correct: 1,
          explanation: "ECG (Electrocardiogram) measures the electrical activity of the heart and detects heart rhythm abnormalities."
        }
      ]
    },
    respiratory: {
      title: "Respiratory System",
      questions: [
        { 
          id: 1,
          q: "What is the primary function of the lungs?", 
          options: ["Filter blood", "Gas exchange", "Produce mucus"], 
          correct: 1,
          explanation: "The lungs facilitate gas exchange - oxygen enters the bloodstream and carbon dioxide is removed."
        },
        { 
          id: 2,
          q: "Which structure prevents food from entering the trachea?", 
          options: ["Larynx", "Epiglottis", "Pharynx"], 
          correct: 1,
          explanation: "The epiglottis is a flap of tissue that covers the trachea during swallowing to prevent food from entering the airway."
        },
        { 
          id: 3,
          q: "Where does gas exchange occur?", 
          options: ["Bronchi", "Alveoli", "Trachea"], 
          correct: 1,
          explanation: "Gas exchange occurs in the alveoli, tiny air sacs in the lungs where oxygen and carbon dioxide are exchanged."
        },
        { 
          id: 4,
          q: "What is COPD?", 
          options: ["Chronic Obstructive Pulmonary Disease", "Common Organ Pathology", "Chest Oxygen Pressure Disorder"], 
          correct: 0,
          explanation: "COPD stands for Chronic Obstructive Pulmonary Disease, a group of lung conditions that cause breathing difficulties."
        },
        { 
          id: 5,
          q: "Which muscle is key for breathing?", 
          options: ["Diaphragm", "Intercostal", "Pectoral"], 
          correct: 0,
          explanation: "The diaphragm is the primary muscle of respiration, contracting to create negative pressure for inhalation."
        }
      ]
    },
    infectious: {
      title: "Infectious Diseases",
      questions: [
        { 
          id: 1,
          q: "What causes tuberculosis?", 
          options: ["Virus", "Bacteria", "Fungus"], 
          correct: 1,
          explanation: "Tuberculosis is caused by Mycobacterium tuberculosis, a type of bacteria that primarily affects the lungs."
        },
        { 
          id: 2,
          q: "How is HIV primarily transmitted?", 
          options: ["Air", "Blood/sexual contact", "Water"], 
          correct: 1,
          explanation: "HIV is transmitted through blood, sexual contact, and from mother to child during birth or breastfeeding."
        },
        { 
          id: 3,
          q: "What is the best way to prevent cholera?", 
          options: ["Mask", "Clean water", "Exercise"], 
          correct: 1,
          explanation: "Cholera is prevented by access to clean water, proper sanitation, and good hygiene practices."
        },
        { 
          id: 4,
          q: "Which mosquito spreads malaria?", 
          options: ["Culex", "Aedes", "Anopheles"], 
          correct: 2,
          explanation: "Anopheles mosquitoes are the primary vectors for malaria transmission."
        },
        { 
          id: 5,
          q: "What does 'antibiotic resistance' mean?", 
          options: ["Antibiotics don't work", "Antibiotics work better", "No side effects"], 
          correct: 0,
          explanation: "Antibiotic resistance occurs when bacteria evolve to survive antibiotic treatment, making infections harder to treat."
        }
      ]
    },
    "child-health": {
      title: "Child Health (UNICEF)",
      questions: [
        { 
          id: 1,
          q: "When should exclusive breastfeeding start?", 
          options: ["After 6 months", "At birth", "After 2 weeks"], 
          correct: 1,
          explanation: "Exclusive breastfeeding should begin within the first hour of birth and continue for the first 6 months of life."
        },
        { 
          id: 2,
          q: "Which vaccine prevents polio?", 
          options: ["BCG", "OPV", "MMR"], 
          correct: 1,
          explanation: "OPV (Oral Polio Vaccine) is used to prevent polio. IPV (Inactivated Polio Vaccine) is also available."
        },
        { 
          id: 3,
          q: "What is stunting?", 
          options: ["Obesity", "Poor growth", "High energy"], 
          correct: 1,
          explanation: "Stunting refers to impaired growth and development in children due to chronic malnutrition."
        },
        { 
          id: 4,
          q: "Which nutrient deficiency causes anemia?", 
          options: ["Vitamin C", "Iron", "Calcium"], 
          correct: 1,
          explanation: "Iron deficiency is the most common cause of anemia, especially in children and pregnant women."
        },
        { 
          id: 5,
          q: "What is ORT used for?", 
          options: ["Fever", "Diarrhea", "Cough"], 
          correct: 1,
          explanation: "ORT (Oral Rehydration Therapy) is used to treat dehydration caused by diarrhea, typically with a solution of salts and sugars."
        }
      ]
    },
    "public-health": {
      title: "Public Health (WHO)",
      questions: [
        { 
          id: 1,
          q: "What is epidemiology?", 
          options: ["Study of drugs", "Study of disease patterns", "Study of surgery"], 
          correct: 1,
          explanation: "Epidemiology is the study of the distribution and determinants of health-related states in populations."
        },
        { 
          id: 2,
          q: "What does 'universal health coverage' mean?", 
          options: ["Free hospitals", "Everyone can access care", "Only rich people get care"], 
          correct: 1,
          explanation: "Universal health coverage means all people have access to quality health services without financial hardship."
        },
        { 
          id: 3,
          q: "Which is a social determinant of health?", 
          options: ["Weather", "Income", "Phone use"], 
          correct: 1,
          explanation: "Income is a key social determinant of health, affecting access to healthcare, nutrition, and living conditions."
        },
        { 
          id: 4,
          q: "What is the goal of health promotion?", 
          options: ["Treat illness", "Prevent disease", "Sell medicine"], 
          correct: 1,
          explanation: "Health promotion aims to enable people to increase control over their health and improve it through education and supportive environments."
        },
        { 
          id: 5,
          q: "Which agency leads global health?", 
          options: ["UNICEF", "WHO", "World Bank"], 
          correct: 1,
          explanation: "The World Health Organization (WHO) is the leading global health authority within the United Nations system."
        }
      ]
    }
  };

  const startQuiz = (topic) => {
    setCurrentQuiz(topic);
    setAnswers({});
    setFeedback({});
    setShowResults(false);
    setShowCorrections(false);
  };

  const handleAnswer = (questionId, selected) => {
    const key = `${currentQuiz}-${questionId}`;
    
    // Prevent changing answer once selected
    if (answers[key] !== undefined) return;

    const isCorrect = selected === quizzes[currentQuiz].questions.find(q => q.id === questionId).correct;

    setAnswers(prev => ({ ...prev, [key]: selected }));
    setFeedback(prev => ({ ...prev, [key]: isCorrect }));
  };

  const handleSubmitQuiz = () => {
    setShowResults(true);
    setShowCorrections(false);
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setAnswers({});
    setFeedback({});
    setShowResults(false);
    setShowCorrections(false);
  };

  const toggleCorrections = () => {
    setShowCorrections(!showCorrections);
  };

  // Show quiz selection screen
  if (!currentQuiz) {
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
            Self-Assessment
          </h1>
          
          <p style={{ 
            textAlign: 'center', 
            marginBottom: '50px',
            fontSize: '1.3rem',
            color: '#555',
            maxWidth: '700px',
            margin: '0 auto 50px',
            lineHeight: '1.6'
          }}>
            Test your knowledge with our interactive quizzes
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginTop: '40px'
          }}>
            {Object.keys(quizzes).map(topic => (
              <div key={topic} style={{
                background: 'white',
                borderRadius: '15px',
                padding: '25px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                border: '1px solid rgba(0,0,0,0.1)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: 'translateY(0)',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-8px)';
                e.target.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
              }}
              onClick={() => startQuiz(topic)}
              >
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '15px',
                  color: '#0d6efd'
                }}>
                  🧠
                </div>

                <h3 style={{ 
                  color: '#0d6efd', 
                  marginBottom: '15px',
                  fontSize: '1.4rem',
                  fontWeight: '700'
                }}>
                  {quizzes[topic].title}
                </h3>
                <p style={{ 
                  color: '#555', 
                  marginBottom: '20px',
                  fontSize: '0.9rem',
                  lineHeight: '1.5'
                }}>
                  {quizzes[topic].questions.length} questions
                </p>
                <div style={{
                  padding: '12px 25px',
                  background: 'linear-gradient(45deg, #0d6efd, #0056b3)',
                  color: 'white',
                  borderRadius: '50px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  display: 'inline-block',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseOver={(e) => e.target.style.background = 'linear-gradient(45deg, #0056b3, #004080)'}
                onMouseOut={(e) => e.target.style.background = 'linear-gradient(45deg, #0d6efd, #0056b3)'}
                >
                  Start Quiz →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const quiz = quizzes[currentQuiz];
  const answeredCount = Object.keys(answers).filter(key => key.startsWith(currentQuiz)).length;
  const progress = (answeredCount / quiz.questions.length) * 100;
  const allAnswered = answeredCount === quiz.questions.length;

  // Calculate score
  const calculateScore = () => {
    let correctCount = 0;
    quiz.questions.forEach(q => {
      const key = `${currentQuiz}-${q.id}`;
      if (feedback[key]) {
        correctCount++;
      }
    });
    return correctCount;
  };

  const score = calculateScore();

  return (
    <div style={{ 
      padding: '60px 0',
      background: '#f9f9f9',
      color: '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <h1 style={{ 
            color: '#0d6efd',
            fontSize: '2rem',
            fontWeight: '700'
          }}>
            {quiz.title}
          </h1>
          <button
            onClick={resetQuiz}
            style={{
              background: '#f0f4fc',
              color: '#0d6efd',
              border: '1px solid #ddd',
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '1rem'
            }}
          >
            ← Back to Quizzes
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            fontSize: '0.9rem',
            color: '#555',
            marginBottom: '8px'
          }}>
            <span>Progress</span>
            <span>{answeredCount} / {quiz.questions.length}</span>
          </div>
          <div style={{
            height: '8px',
            backgroundColor: '#e0e0e0',
            borderRadius: '8px',
            overflow: 'hidden',
            marginTop: '3px'
          }}>
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: '#0d6efd',
                transition: 'width 0.5s ease',
                borderRadius: '8px'
              }}
            ></div>
          </div>
        </div>

        {/* Quiz Container Div */}
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)',
          marginBottom: '40px'
        }}>
          {/* Questions */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            {quiz.questions.map((q) => {
              const key = `${currentQuiz}-${q.id}`;
              const userAnswer = answers[key];
              const isCorrect = feedback[key];
              
              return (
                <div key={q.id} style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{ 
                    marginBottom: '15px',
                    fontSize: '1.2rem',
                    color: '#0d6efd',
                    fontWeight: '600'
                  }}>
                    {q.id}. {q.q}
                  </h3>
                  
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px' 
                  }}>
                    {q.options.map((opt, i) => {
                      let buttonStyle = {
                        padding: '12px 15px',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                        background: 'white',
                        textAlign: 'left',
                        cursor: userAnswer !== undefined ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s',
                        fontSize: '0.95rem',
                        fontWeight: '500'
                      };
                      
                      // Style based on answer state
                      if (userAnswer === i) {
                        if (isCorrect) {
                          buttonStyle.background = '#d0ebff';
                          buttonStyle.borderColor = '#0d6efd';
                          buttonStyle.fontWeight = '600';
                        } else {
                          buttonStyle.background = '#ffe6e6';
                          buttonStyle.borderColor = '#ff5c5c';
                          buttonStyle.fontWeight = '600';
                        }
                      }
                      
                      return (
                        <button
                          key={i}
                          onClick={() => handleAnswer(q.id, i)}
                          disabled={userAnswer !== undefined}
                          style={buttonStyle}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Feedback */}
                  {userAnswer !== undefined && (
                    <div style={{
                      marginTop: '12px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: isCorrect ? '#d0ebff' : '#ffe6e6',
                      border: `2px solid ${isCorrect ? '#0d6efd' : '#ff5c5c'}`,
                      color: isCorrect ? '#0d6efd' : '#ff5c5c',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      {isCorrect ? '✅ Correct!' : '❌ Incorrect.'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit Button */}
          {!showResults && allAnswered && (
            <div style={{ 
              textAlign: 'center', 
              marginTop: '30px'
            }}>
              <button
                onClick={handleSubmitQuiz}
                style={{
                  background: '#0d6efd',
                  color: 'white',
                  border: 'none',
                  padding: '15px 30px',
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 6px 15px rgba(13, 110, 253, 0.3)'
                }}
                onMouseOver={(e) => e.target.style.background = '#0056b3'}
                onMouseOut={(e) => e.target.style.background = '#0d6efd'}
              >
                See Results
              </button>
            </div>
          )}
        </div>

        {/* Results Screen */}
        {showResults && (
          <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '35px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            border: '1px solid rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <h2 style={{ 
              color: '#0d6efd', 
              marginBottom: '25px',
              fontSize: '2rem',
              fontWeight: '700'
            }}>
              Quiz Results
            </h2>
            
            <div style={{
              fontSize: '3rem',
              fontWeight: '700',
              color: score >= 3 ? '#51cf66' : '#ff5c5c',
              marginBottom: '25px'
            }}>
              {score}/{quiz.questions.length}
            </div>
            
            <p style={{
              fontSize: '1.2rem',
              marginBottom: '35px',
              color: '#555',
              lineHeight: '1.6'
            }}>
              {score >= 3 
                ? '🎉 Great job! You did well on this quiz.' 
                : '💪 Keep studying! You can do better.'}
            </p>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '15px',
              flexWrap: 'wrap',
              marginBottom: '35px'
            }}>
              <button
                onClick={resetQuiz}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '12px 25px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1.1rem'
                }}
              >
                Back to Quizzes
              </button>
              
              <button
                onClick={() => {
                  setAnswers({});
                  setFeedback({});
                  setShowResults(false);
                }}
                style={{
                  background: '#0d6efd',
                  color: 'white',
                  border: 'none',
                  padding: '12px 25px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1.1rem'
                }}
              >
                Retake Quiz
              </button>
              
              {score < quiz.questions.length && (
                <button
                  onClick={toggleCorrections}
                  style={{
                    background: '#ffc107',
                    color: '#000',
                    border: 'none',
                    padding: '12px 25px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1.1rem'
                  }}
                >
                  {showCorrections ? 'Hide Corrections' : 'View Corrections'} ({quiz.questions.length - score})
                </button>
              )}
            </div>

            {/* Corrections Section */}
            {showCorrections && score < quiz.questions.length && (
              <div style={{
                marginTop: '35px',
                padding: '25px',
                background: '#fff3cd',
                border: '1px solid #ffeaa7',
                borderRadius: '12px',
                textAlign: 'left'
              }}>
                <h3 style={{ 
                  color: '#856404', 
                  marginBottom: '20px',
                  textAlign: 'center',
                  fontSize: '1.5rem',
                  fontWeight: '700'
                }}>
                  📝 Corrections & Explanations
                </h3>
                
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }}>
                  {quiz.questions.map((q) => {
                    const key = `${currentQuiz}-${q.id}`;
                    const userAnswer = answers[key];
                    const isCorrect = feedback[key];
                    
                    // Only show incorrect answers
                    if (isCorrect) return null;
                    
                    return (
                      <div key={q.id} style={{
                        background: '#fefefe',
                        padding: '18px',
                        borderRadius: '10px',
                        border: '2px solid #ffeaa7'
                      }}>
                        <h4 style={{ 
                          color: '#0d6efd', 
                          marginBottom: '10px',
                          fontSize: '1.1rem'
                        }}>
                          Question {q.id}: {q.q}
                        </h4>
                        
                        <div style={{ marginBottom: '12px' }}>
                          <strong style={{ color: '#555' }}>
                            Your Answer: 
                          </strong>
                          <span style={{ 
                            color: '#ff5c5c', 
                            marginLeft: '8px',
                            fontWeight: '600',
                            fontSize: '0.95rem'
                          }}>
                            {q.options[userAnswer] || 'No answer'}
                          </span>
                        </div>
                        
                        <div style={{ marginBottom: '12px' }}>
                          <strong style={{ color: '#555' }}>
                            Correct Answer: 
                          </strong>
                          <span style={{ 
                            color: '#51cf66', 
                            marginLeft: '8px',
                            fontWeight: '600',
                            fontSize: '0.95rem'
                          }}>
                            {q.options[q.correct]}
                          </span>
                        </div>
                        
                        <div style={{
                          background: '#e9ecef',
                          padding: '12px',
                          borderRadius: '8px',
                          borderLeft: '4px solid #0d6efd'
                        }}>
                          <strong style={{ color: '#0d6efd', fontSize: '0.95rem' }}>Explanation:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SelfAssessment;