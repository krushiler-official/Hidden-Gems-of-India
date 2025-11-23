import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import bgImage from '../photo/hero-bg.jpg';

const Feedback = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    category: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Feedback submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        category: 'general',
        message: ''
      });
    }, 3000);
  };

  const styles = {
    page: {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      color: '#fff',
    },
    overlay: {
      backgroundColor: 'rgba(0,0,0,0.7)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
    },
    content: {
      flex: '1',
      padding: '2rem',
      maxWidth: '1000px',
      margin: '0 auto',
      paddingBottom: '4rem',
    },
    backButton: {
      backgroundColor: '#9c27b0',
      color: '#fff',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      marginBottom: '2rem',
      transition: 'all 0.3s ease',
      fontWeight: 'bold',
    },
    heading: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#ffeb3b',
      marginBottom: '1rem',
      textAlign: 'center',
      textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
    },
    subheading: {
      fontSize: '1.2rem',
      color: '#eee',
      textAlign: 'center',
      marginBottom: '3rem',
      lineHeight: '1.6',
      textShadow: '1px 1px 5px rgba(0,0,0,0.6)',
    },
    formContainer: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      padding: '2.5rem',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255,255,255,0.2)',
      marginBottom: '2rem',
    },
    formGroup: {
      marginBottom: '1.5rem',
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      color: '#ffeb3b',
      fontWeight: 'bold',
      fontSize: '1rem',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.3)',
      backgroundColor: 'rgba(255,255,255,0.1)',
      color: '#fff',
      fontSize: '16px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.3)',
      backgroundColor: 'rgba(255,255,255,0.1)',
      color: '#fff',
      fontSize: '16px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
      minHeight: '120px',
      resize: 'vertical',
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.3)',
      backgroundColor: 'rgba(255,255,255,0.1)',
      color: '#fff',
      fontSize: '16px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
    },
    submitButton: {
      backgroundColor: '#4caf50',
      color: '#fff',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '50px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold',
      transition: 'all 0.3s ease',
      width: '50%',
      marginTop: '1rem',
      marginLeft: '13rem',
    },
    ratingContainer: {
      display: 'flex',
      gap: '10px',
      alignItems: 'center',
      marginTop: '0.5rem',
    },
    star: {
      fontSize: '2rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    successMessage: {
      backgroundColor: 'rgba(76, 175, 80, 0.2)',
      border: '1px solid rgba(76, 175, 80, 0.5)',
      borderRadius: '15px',
      padding: '2rem',
      textAlign: 'center',
      backdropFilter: 'blur(15px)',
    },
    successIcon: {
      fontSize: '4rem',
      marginBottom: '1rem',
    },
    successTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#4caf50',
      marginBottom: '0.5rem',
    },
    successText: {
      color: '#eee',
      fontSize: '1rem',
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '3rem',
    },
    featureCard: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      padding: '1.5rem',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255,255,255,0.2)',
      textAlign: 'center',
      transition: 'all 0.3s ease',
    },
    featureIcon: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
    },
    featureTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#ffeb3b',
      marginBottom: '0.5rem',
    },
    featureText: {
      color: '#eee',
      fontSize: '0.9rem',
      lineHeight: '1.5',
    },
  };

  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.overlay}>
          <Header />
          <div style={styles.content}>
            <button 
              style={styles.backButton}
              onClick={() => navigate('/')}
              onMouseOver={(e) => e.target.style.backgroundColor = '#7b1fa2'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#9c27b0'}
            >
              ← Back to Home
            </button>
            
            <div style={styles.successMessage}>
              <div style={styles.successIcon}>✅</div>
              <h2 style={styles.successTitle}>Thank You!</h2>
              <p style={styles.successText}>
                Your feedback has been submitted successfully. We appreciate your input 
                and will use it to improve your travel experience.
              </p>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <Header />
        <div style={styles.content}>
          <button 
            style={styles.backButton}
            onClick={() => navigate('/')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#7b1fa2'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#9c27b0'}
          >
            ← Back to Home
          </button>
          
          <h1 style={styles.heading}>Your Feedback Matters</h1>
          <p style={styles.subheading}>
            Help us improve your travel experience by sharing your thoughts, suggestions, 
            and feedback about Hidden Gems.
          </p>

          {/* Why Feedback Matters */}
          <div style={styles.featuresGrid}>
            <div 
              style={styles.featureCard}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.featureIcon}>💡</div>
              <h3 style={styles.featureTitle}>Improve Experience</h3>
              <p style={styles.featureText}>
                Your suggestions help us enhance our platform and discover new hidden gems.
              </p>
            </div>
            
            <div 
              style={styles.featureCard}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.featureIcon}>🌟</div>
              <h3 style={styles.featureTitle}>Rate Destinations</h3>
              <p style={styles.featureText}>
                Share your experiences to help fellow travelers make informed decisions.
              </p>
            </div>
            
            <div 
              style={styles.featureCard}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.featureIcon}>🤝</div>
              <h3 style={styles.featureTitle}>Build Community</h3>
              <p style={styles.featureText}>
                Join our community of explorers and contribute to the travel ecosystem.
              </p>
            </div>
          </div>

          {/* Feedback Form */}
          <div style={styles.formContainer}>
            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="Enter your full name"
                  required
                  onFocus={(e) => e.target.style.borderColor = '#ffeb3b'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="Enter your email address"
                  required
                  onFocus={(e) => e.target.style.borderColor = '#ffeb3b'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Overall Rating</label>
                <div style={styles.ratingContainer}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{
                        ...styles.star,
                        color: star <= formData.rating ? '#ffeb3b' : '#666',
                      }}
                      onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    >
                      ⭐
                    </span>
                  ))}
                  <span style={{ marginLeft: '10px', color: '#eee' }}>
                    ({formData.rating}/5)
                  </span>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Feedback Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  style={styles.select}
                  onFocus={(e) => e.target.style.borderColor = '#ffeb3b'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                >
                  <option value="general">General Feedback</option>
                  <option value="destination">Destination Suggestion</option>
                  <option value="website">Website Experience</option>
                  <option value="content">Content Quality</option>
                  <option value="bug">Report a Bug</option>
                  <option value="feature">Feature Request</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Your Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  style={styles.textarea}
                  placeholder="Share your thoughts, suggestions, or experiences with us..."
                  required
                  onFocus={(e) => e.target.style.borderColor = '#ffeb3b'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                />
              </div>

              <button
                type="submit"
                style={styles.submitButton}
                onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4caf50'}
              >
                Submit Feedback 📤
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Feedback;
