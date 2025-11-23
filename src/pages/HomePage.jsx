import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Fade, Slide, Zoom } from "react-awesome-reveal";
import Header from "../components/Header";
import Footer from "../components/Footer";
import heroImage from "../photo/hero-bg.jpg";


const HomePage = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isTablet = screenWidth > 480;
  const isDesktop = screenWidth > 768;

  const styles = {
    homepage: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      backgroundImage: `url(${heroImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: isDesktop ? "fixed" : "scroll",
      color: "white",
    },
    overlay: {
      background: "rgba(0, 0, 0, 0.4)",
      flex: 1,
    },
    heroSection: {
      flex: 1,
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: isDesktop ? "80px" : "70px",
    },
    heroContent: {
      textAlign: "center",
      color: "white",
      maxWidth: "800px",
      zIndex: 1,
    },
    heroTitle: {
      fontSize: isDesktop ? "3.5rem" : isTablet ? "2.5rem" : "2rem",
      fontWeight: "bold",
      marginBottom: isDesktop ? "1.5rem" : isTablet ? "1rem" : "0.8rem",
      lineHeight: 1.2,
      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
    },
    heroSubtitle: {
      fontSize: isDesktop ? "1.4rem" : isTablet ? "1.1rem" : "1rem",
      marginBottom: isDesktop ? "2.5rem" : isTablet ? "2rem" : "1.5rem",
      lineHeight: 1.6,
      fontWeight: 300,
      textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)",
    },
    heroButton: {
      backgroundColor: "#4CAF50",
      color: "white",
      border: "none",
      padding: isDesktop ? "1rem 2.5rem" : isTablet ? "0.8rem 2rem" : "0.7rem 1.5rem",
      fontSize: isDesktop ? "1.2rem" : isTablet ? "1rem" : "0.9rem",
      fontWeight: 600,
      borderRadius: "50px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      textTransform: "uppercase",
      letterSpacing: "1px",
      boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)",
    },
    section: {
      padding: "4rem 2rem",
      maxWidth: "1200px",
      margin: "0 auto",
      textAlign: "center",      
      borderRadius: "10px",
    },
    sectionTitle: {
      fontSize: "2rem",
      marginBottom: "1rem",
      color: "white",
    },
    sectionText: {
      color: "#f0f0f0",
      maxWidth: "800px",
      margin: "0 auto",
      lineHeight: 1.6,
    },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : isTablet ? "repeat(2, 1fr)" : "1fr",
      gap: "1.5rem",
      marginTop: "2rem",
    },
    card: {
      background: "rgba(255,255,255,0.1)",
      borderRadius: "10px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      padding: "1.5rem",
      textAlign: "center",
      transition: "transform 0.3s ease",
      color: "white",
    },
    cardImage: {
      width: "100%",
      height: "200px",
      borderRadius: "8px",
      objectFit: "cover",
      marginBottom: "1rem",
    }
  };

  return (
    <div style={styles.homepage}>
      <div style={styles.overlay}>
        <Header />

        {/* Hero */}
        <main style={styles.heroSection}>
          <Fade triggerOnce>
            <div style={styles.heroContent}>
              <h1 style={styles.heroTitle}>Explore India's Hidden Natural Gems</h1>
              <p style={styles.heroSubtitle}>
                Discover the untouched beauty of India, from serene valleys to pristine islands.
              </p>
              <button
                style={styles.heroButton}
                onClick={() => navigate("/explore")}
              >
                Explore Now
              </button>
            </div>
          </Fade>
        </main>

        {/* About Section */}
        <section style={styles.section}>
          <Slide triggerOnce direction="up">
            <h2 style={styles.sectionTitle}>About Hidden Gems</h2>
            <p style={styles.sectionText}>
              We are passionate about showcasing the unexplored natural wonders of India.
              From lush green forests to peaceful beaches, we guide you to destinations
              that remain untouched by mass tourism.
            </p>
          </Slide>
        </section>

        {/* Popular Destinations */}
        <section style={styles.section}>
          <Zoom triggerOnce>
            <h2 style={styles.sectionTitle}>Popular Destinations</h2>
            <div style={styles.cardGrid}>
              <div
                style={styles.card}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <img
                  src={require('../photo/kevadiya 1.jpeg')}
                  alt="Kevadia (Zarwani Falls)"
                  style={styles.cardImage}
                />
                <h3>Kevadia (Zarwani Falls), Vadodara</h3>
                <p>Discover the hidden charm of Kevadia, where the world’s tallest statue meets lush forests and waterfalls.</p>
              </div>
              
              <div
                style={styles.card}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <img
                  src={require('../photo/gavi1.jpeg')}
                  alt="Gavi Kerala"
                  style={styles.cardImage}
                />
                <h3>Gavi Kerala</h3>
                <p>Discover the hidden GEM of Kerala.Gavi is a hidden gem renowned for its pristine forests, and breathtaking natural landscapes.</p>
              </div>
              
              <div
                style={styles.card}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <img
                  src={require('../photo/netarhat 1.jpeg')}
                  alt="Netarhat "
                  style={styles.cardImage}
                />
                <h3>Netrahat Jharkhand</h3>
                <p> discover the gem of Jharkhand.Netarhat, also known as the "Queen of Chotanagpur", is an offbeat hill station in Jharkhand.</p>
              </div>
            </div>
          </Zoom>
        </section>

        {/* Why Choose Us */}
        <section style={styles.section}>
          <Fade triggerOnce>
            <h2 style={styles.sectionTitle}>Why Choose Us</h2>
            <p style={styles.sectionText}>
              We focus on sustainable tourism, ensuring that every journey benefits
              local communities while preserving the natural beauty of the destination.
            </p>
          </Fade>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
