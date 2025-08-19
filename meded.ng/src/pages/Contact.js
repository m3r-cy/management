import React, { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div style={{ 
        padding: '60px 0',
        background: '#f9f9f9',
        color: '#333',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container">
          <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            background: 'white',
            borderRadius: '20px',
            padding: '60px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
            border: '1px solid rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '5rem',
              marginBottom: '30px',
              color: '#51cf66'
            }}>
              ✅
            </div>
            
            <h1 style={{ 
              color: '#51cf66', 
              marginBottom: '30px',
              fontSize: '2.8rem',
              fontWeight: '700'
            }}>
              Message Received!
            </h1>
            
            <p style={{ 
              fontSize: '1.3rem',
              marginBottom: '40px',
              color: '#555',
              lineHeight: '1.7'
            }}>
              Thank you for your message, <strong>{name}</strong>. 
              We've received your inquiry and will respond as soon as possible.
            </p>
            
            <div style={{
              background: '#f0f4fc',
              borderRadius: '15px',
              padding: '25px',
              marginBottom: '40px',
              border: '1px solid #0d6efd'
            }}>
              <p style={{ 
                margin: 0,
                fontSize: '1.1rem',
                color: '#0d6efd',
                fontWeight: '600'
              }}>
                <strong>What happens next?</strong><br />
                Our team will review your message and respond within 24-48 hours.
              </p>
            </div>
            
            <button
              onClick={() => {
                setIsSubmitted(false);
                setName('');
                setEmail('');
                setSubject('');
                setMessage('');
              }}
              style={{
                padding: '18px 40px',
                background: 'linear-gradient(45deg, #0d6efd, #0056b3)',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                fontSize: '1.3rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 6px 15px rgba(13, 110, 253, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 8px 20px rgba(13, 110, 253, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 6px 15px rgba(13, 110, 253, 0.3)';
              }}
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '60px 0',
      background: '#f9f9f9',
      color: '#333',
      minHeight: '100vh'
    }}>
      <div className="container">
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
            Contact Us
          </h1>
          
          <p style={{ 
            fontSize: '1.4rem',
            color: '#555',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Have questions, suggestions, or feedback? We'd love to hear from you!
          </p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.1)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{ 
            color: '#0d6efd', 
            marginBottom: '30px',
            fontSize: '2rem',
            fontWeight: '700',
            textAlign: 'center'
          }}>
            Send us a Message
          </h2>
          
          <form onSubmit={handleSubmit}>
            {/* Name Field */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#0d6efd',
                fontSize: '1.2rem'
              }}>
                Your Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '2px solid #ddd',
                  background: '#f9f9f9',
                  color: '#333',
                  fontSize: '1.1rem',
                  transition: 'border-color 0.3s',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#0d6efd',
                fontSize: '1.2rem'
              }}>
                Your Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '2px solid #ddd',
                  background: '#f9f9f9',
                  color: '#333',
                  fontSize: '1.1rem',
                  transition: 'border-color 0.3s',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
              <p style={{
                fontSize: '0.95rem',
                color: '#666',
                marginTop: '8px'
              }}>
                Optional, but helps us respond to you directly
              </p>
            </div>

            {/* Subject Field */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#0d6efd',
                fontSize: '1.2rem'
              }}>
                Subject *
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '2px solid #ddd',
                  background: '#f9f9f9',
                  color: '#333',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              >
                <option value="">-- Please select a topic --</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Course Content">Course Content</option>
                <option value="Resource Request">Resource Request</option>
                <option value="Technical Issue">Technical Issue</option>
                <option value="Website Feedback">Website Feedback</option>
                <option value="Partnership">Partnership Opportunity</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message Field */}
            <div style={{ marginBottom: '40px' }}>
              <label style={{
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600',
                color: '#0d6efd',
                fontSize: '1.2rem'
              }}>
                Your Message *
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="6"
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '2px solid #ddd',
                  background: '#f9f9f9',
                  color: '#333',
                  fontSize: '1.1rem',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  transition: 'border-color 0.3s',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '20px',
                background: isLoading ? 'linear-gradient(45deg, #6c757d, #5a6268)' : 'linear-gradient(45deg, #0d6efd, #0056b3)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.3rem',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 6px 15px rgba(13, 110, 253, 0.3)'
              }}
              onMouseOver={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 8px 20px rgba(13, 110, 253, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 6px 15px rgba(13, 110, 253, 0.3)';
                }
              }}
            >
              {isLoading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>🔄</span>
                  Processing...
                </span>
              ) : (
                'Send Message'
              )}
            </button>

            {/* Enhanced Privacy Note */}
            <div style={{
              marginTop: '30px',
              padding: '25px',
              background: '#f0f4fc',
              borderRadius: '15px',
              border: '1px solid #0d6efd',
              fontSize: '1rem'
            }}>
              <strong style={{ color: '#0d6efd' }}>🔒 Privacy Note:</strong> This is a front-end only website. 
              Your information is never stored or saved on any server. 
              This form is for demonstration purposes only - messages are not sent to any email address.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;