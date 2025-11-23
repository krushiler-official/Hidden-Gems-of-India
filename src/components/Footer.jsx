import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const styles = {
    footer: {
      background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #4CAF50 100%)',
      color: 'white',
      marginTop: 'auto',
      position: 'relative',
      overflow: 'hidden'
    },
    footerOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      opacity: 0.5
    },
    footerContent: {
      position: 'relative',
      zIndex: 2,
      padding: '3rem 0 1rem'
    },
    footerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
    },
    footerGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      marginBottom: '2rem'
    },
    footerSection: {
      textAlign: 'left'
    },
    footerTitle: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#FFD700',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    footerText: {
      fontSize: '0.95rem',
      lineHeight: '1.6',
      marginBottom: '0.5rem',
      opacity: 0.9
    },
    socialIcons: {
      display: 'flex',
      gap: '1rem',
      marginTop: '1rem'
    },
    socialIcon: {
      color: 'white',
      width: '45px',
      height: '45px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
      fontSize: '18px'
    },
    bottomBar: {
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '1.5rem 0',
      textAlign: 'center',
      background: 'rgba(0, 0, 0, 0.1)'
    },
    copyrightText: {
      fontSize: '0.9rem',
      opacity: 0.8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      flexWrap: 'wrap'
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.footerOverlay}></div>
      <div style={styles.footerContent}>
        <div style={styles.footerContainer}>
          <div style={styles.footerGrid}>
            {/* Company Info */}
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>
                💎 Hidden Gems
              </h3>
              <p style={styles.footerText}>
                Discover India's most beautiful and unexplored destinations. We specialize in sustainable tourism that benefits local communities while preserving natural beauty.
              </p>
              <div style={styles.socialIcons}>
                <a 
                  href="#facebook" 
                  style={styles.socialIcon} 
                  aria-label="Facebook"
                  onMouseEnter={(e) => {
                    e.target.style.background = '#1877F2';
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(24, 119, 242, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaFacebookF />
                </a>
                <a 
                  href="#instagram" 
                  style={styles.socialIcon} 
                  aria-label="Instagram"
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)';
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(221, 42, 123, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaInstagram />
                </a>
                <a 
                  href="#twitter" 
                  style={styles.socialIcon} 
                  aria-label="Twitter"
                  onMouseEnter={(e) => {
                    e.target.style.background = '#1DA1F2';
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(29, 161, 242, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaTwitter />
                </a>
                <a 
                  href="#linkedin" 
                  style={styles.socialIcon} 
                  aria-label="LinkedIn"
                  onMouseEnter={(e) => {
                    e.target.style.background = '#0A66C2';
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(10, 102, 194, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>
                🔗 Quick Links
              </h3>
              <div style={styles.footerText}>🏠 Home</div>
              <div style={styles.footerText}>🗺️ Explore Regions</div>
              <div style={styles.footerText}>ℹ️ About Us</div>
              <div style={styles.footerText}>💬 Feedback</div>
              <div style={styles.footerText}>📞 Contact</div>
            </div>

            {/* Contact Info */}
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>
                📞 Contact Us
              </h3>
              <div style={{...styles.footerText, display: 'flex', alignItems: 'center', gap: '8px'}}>
                <FaMapMarkerAlt /> New Delhi, India
              </div>
              <div style={{...styles.footerText, display: 'flex', alignItems: 'center', gap: '8px'}}>
                <FaPhone /> +91 98765 43210
              </div>
              <div style={{...styles.footerText, display: 'flex', alignItems: 'center', gap: '8px'}}>
                <FaEnvelope /> info@hiddengems.com
              </div>
              <div style={styles.footerText}>
                🕒 Available 24/7 for your travel needs
              </div>
            </div>
          </div>
        </div>
        
        <div style={styles.bottomBar}>
          <div style={styles.footerContainer}>
            <div style={styles.copyrightText}>
              <span>© 2025 Hidden Gems of India</span>
              <span>•</span>
              <span>Made with</span>
              <FaHeart style={{color: '#FF6B6B'}} />
              <span>in India</span>
              <span>•</span>
              <span>All rights reserved</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
