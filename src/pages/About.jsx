import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import bgImage from '../photo/hero-bg.jpg';

const About = () => {
  const navigate = useNavigate();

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
      maxWidth: '1200px',
      margin: '0 auto',
      paddingBottom: '4rem',
    },
    backButton: {
      backgroundColor: '#2196f3',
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
      fontSize: '1.3rem',
      color: '#eee',
      textAlign: 'center',
      marginBottom: '3rem',
      lineHeight: '1.6',
      textShadow: '1px 1px 5px rgba(0,0,0,0.6)',
    },
    sectionContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem',
    },
    card: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      padding: '2rem',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255,255,255,0.2)',
      transition: 'all 0.3s ease',
    },
    cardIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      textAlign: 'center',
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#ffeb3b',
      marginBottom: '1rem',
      textAlign: 'center',
    },
    cardText: {
      color: '#eee',
      lineHeight: '1.6',
      textAlign: 'center',
    },
    missionSection: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      padding: '2.5rem',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255,255,255,0.2)',
      marginBottom: '3rem',
    },
    missionTitle: {
      fontSize: '2.2rem',
      color: '#ffeb3b',
      marginBottom: '1.5rem',
      textAlign: 'center',
      textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
    },
    missionText: {
      fontSize: '1.1rem',
      color: '#eee',
      lineHeight: '1.8',
      textAlign: 'center',
      marginBottom: '1.5rem',
    },
    statsSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      marginBottom: '3rem',
    },
    statCard: {
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      padding: '1.5rem',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255,255,255,0.2)',
      textAlign: 'center',
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#ffeb3b',
      marginBottom: '0.5rem',
    },
    statLabel: {
      color: '#eee',
      fontSize: '1rem',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <Header />
        <div style={styles.content}>
          <button 
            style={styles.backButton}
            onClick={() => navigate('/')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1976d2'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2196f3'}
          >
            ← Back to Home
          </button>
          
          <h1 style={styles.heading}>About Hidden Gems</h1>
          <p style={styles.subheading}>
            Discover India's best-kept secrets and explore the unexplored wonders 
            that make our incredible country truly magical.
          </p>

          {/* Mission Section */}
          <div style={styles.missionSection}>
            <h2 style={styles.missionTitle}>Our Mission</h2>
            <p style={styles.missionText}>
              At Hidden Gems, we believe that India's true beauty lies not just in its famous landmarks, 
              but in the countless unexplored destinations waiting to be discovered. Our mission is to 
              connect travelers with authentic, offbeat experiences that showcase the rich cultural 
              heritage, natural beauty, and diverse traditions of incredible India.
            </p>
            <p style={styles.missionText}>
              We curate unique travel experiences that go beyond the typical tourist trail, helping 
              you discover places where stories come alive, cultures thrive, and memories are made.
            </p>
          </div>

          {/* What We Offer */}
          <div style={styles.sectionContainer}>
            <div 
              style={styles.card}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.cardIcon}>🗺️</div>
              <h3 style={styles.cardTitle}>Curated Destinations</h3>
              <p style={styles.cardText}>
                Handpicked hidden gems across all regions of India, from mystical valleys 
                to ancient temples, pristine beaches to snow-capped mountains.
              </p>
            </div>
            
            <div 
              style={styles.card}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.cardIcon}>📱</div>
              <h3 style={styles.cardTitle}>Travel Information</h3>
              <p style={styles.cardText}>
                Comprehensive travel guides with transportation details, best visiting times, 
                weather information, and local insights for each destination.
              </p>
            </div>
            
            <div 
              style={styles.card}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={styles.cardIcon}>🌟</div>
              <h3 style={styles.cardTitle}>Authentic Experiences</h3>
              <p style={styles.cardText}>
                Connect with local cultures, traditions, and communities for genuine 
                travel experiences that create lasting memories.
              </p>
            </div>
          </div>

          {/* Statistics */}
          <div style={styles.statsSection}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>25+</div>
              <div style={styles.statLabel}>Hidden Destinations</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>28</div>
              <div style={styles.statLabel}>States Covered</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>1K+</div>
              <div style={styles.statLabel}>Happy Travelers</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>4.5★</div>
              <div style={styles.statLabel}>User Rating</div>
            </div>
          </div>
        </div>
      <Footer />
    </div>
    </div>
  );
};

export default About;
