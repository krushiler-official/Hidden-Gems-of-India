import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bgImage from "../photo/hero-bg.jpg";

const EastIndia = () => {
  const navigate = useNavigate();
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [places, setPlaces] = useState([]);
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch both states + places from db.json
  useEffect(() => {
    fetch("http://localhost:3000/eastIndia")
      .then((res) => res.json())
      .then((data) => {
        setPlaces(data.places || []);
        setStates(data.states || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  const styles = {
    page: {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      color: "#fff",
    },
    overlay: {
      backgroundColor: "rgba(0,0,0,0.7)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    },
    content: {
      flex: "1",
      padding: "2rem",
      maxWidth: "1400px",
      margin: "0 auto",
      paddingBottom: "4rem",
    },
    backButton: {
      backgroundColor: "#43a047",
      color: "#fff",
      border: "none",
      padding: "12px 24px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      marginBottom: "2rem",
      transition: "all 0.3s ease",
      fontWeight: "bold",
    },
    heading: {
      fontSize: "3rem",
      fontWeight: "bold",
      color: "#ffeb3b",
      marginBottom: "1rem",
      textAlign: "center",
      textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
    },
    description: {
      fontSize: "1.2rem",
      color: "#eee",
      textAlign: "center",
      marginBottom: "3rem",
      lineHeight: "1.6",
      textShadow: "1px 1px 5px rgba(0,0,0,0.6)",
    },
    statesSection: {
      marginBottom: "3rem",
      textAlign: "center",
    },
    sectionTitle: {
      fontSize: "2.2rem",
      color: "#ffeb3b",
      marginBottom: "1.5rem",
      textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
    },
    statesList: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      justifyContent: "center",
      marginBottom: "2rem",
    },
    stateTag: {
      backgroundColor: "rgba(67, 160, 71, 0.8)",
      color: "#fff",
      padding: "8px 16px",
      borderRadius: "25px",
      fontSize: "14px",
      fontWeight: "bold",
      border: "2px solid rgba(67, 160, 71, 0.3)",
    },
    placesGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
      gap: "2rem",
      marginTop: "2rem",
    },
    placeCard: {
      backgroundColor: "rgba(255,255,255,0.1)",
      borderRadius: "15px",
      padding: "1.5rem",
      backdropFilter: "blur(15px)",
      border: "1px solid rgba(255,255,255,0.2)",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    placeCategory: {
      fontSize: "0.9rem",
      color: "#43a047",
      fontWeight: "bold",
      marginBottom: "0.8rem",
      textTransform: "uppercase",
    },
    placeName: {
      fontSize: "1.4rem",
      fontWeight: "bold",
      color: "#ffeb3b",
      marginBottom: "0.5rem",
    },
    placeShortDesc: {
      color: "#eee",
      lineHeight: "1.5",
      marginBottom: "1rem",
    },
    viewDetailsBtn: {
      backgroundColor: "#43a047",
      color: "#fff",
      border: "none",
      padding: "8px 16px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "bold",
      transition: "background-color 0.3s ease",
    },
    modal: {
      position: "fixed",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.9)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      padding: "2rem",
    },
    modalContent: {
      backgroundColor: "rgba(255,255,255,0.95)",
      color: "#333",
      borderRadius: "15px",
      padding: "2rem",
      maxWidth: "800px",
      maxHeight: "90vh",
      overflow: "auto",
      position: "relative",
    },
    closeBtn: {
      position: "absolute",
      top: "15px",
      right: "20px",
      background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "#666",
    },
    modalTitle: {
      fontSize: "2rem",
      fontWeight: "bold",
      color: "#43a047",
      marginBottom: "1rem",
    },
    photoGallery: {
      display: "flex",
      gap: "10px",
      marginBottom: "1.5rem",
      overflowX: "auto",
      padding: "10px 0",
    },
    photo: {
      width: "150px",
      height: "100px",
      objectFit: "cover",
      borderRadius: "8px",
      flexShrink: 0,
    },
    infoSection: {
      marginBottom: "1.5rem",
    },
    infoTitle: {
      fontSize: "1.2rem",
      fontWeight: "bold",
      color: "#43a047",
      marginBottom: "0.5rem",
    },
    infoText: {
      lineHeight: "1.6",
      marginBottom: "1rem",
    },
    transportGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "1rem",
      marginTop: "1rem",
    },
    transportItem: {
      backgroundColor: "#f5f5f5",
      padding: "1rem",
      borderRadius: "8px",
      border: "1px solid #ddd",
    },
    transportLabel: {
      fontWeight: "bold",
      color: "#43a047",
      marginBottom: "0.5rem",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <Header />
        <div style={styles.content}>
          {/* Back button */}
          <button
            style={styles.backButton}
            onClick={() => navigate("/explore")}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#388e3c")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#43a047")}
          >
            ← Back to Explore
          </button>

          {/* Title + description */}
          <h1 style={styles.heading}>East India</h1>
          <p style={styles.description}>
            Discover the intellectual and cultural heart of India. From
            Kolkata's colonial architecture and literary heritage to the
            mystical Sundarbans and ancient temples of Odisha, East India
            offers a unique blend of tradition and modernity.
          </p>

          {/* States */}
          <div style={styles.statesSection}>
            <h2 style={styles.sectionTitle}>States & Territories</h2>
            <div style={styles.statesList}>
              {states.map((state, index) => (
                <span key={index} style={styles.stateTag}>
                  {state.name || state}
                </span>
              ))}
            </div>
          </div>

          {/* Places */}
          <div>
            <h2 style={styles.sectionTitle}>Places to Explore</h2>
            {loading ? (
              <p>Loading places...</p>
            ) : (
              <div style={styles.placesGrid}>
                {places.map((place) => (
                  <div
                    key={place.id}
                    style={styles.placeCard}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "translateY(-8px)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "translateY(0)")
                    }
                  >
                    <div style={styles.placeCategory}>{place.category}</div>
                    <h3 style={styles.placeName}>{place.name}</h3>
                    <p style={styles.placeShortDesc}>{place.shortDesc}</p>
                    <button
                      style={styles.viewDetailsBtn}
                      onClick={() => setSelectedPlace(place)}
                      onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#66bb6a")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#43a047")
                      }
                    >
                      View Details & Travel Info
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>

      {/* Modal */}
      {selectedPlace && (
        <div style={styles.modal} onClick={() => setSelectedPlace(null)}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={styles.closeBtn}
              onClick={() => setSelectedPlace(null)}
            >
              ×
            </button>
            <h2 style={styles.modalTitle}>{selectedPlace.name}</h2>

            {/* Photos */}
            <div style={styles.photoGallery}>
              {selectedPlace.photos.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  alt={`${selectedPlace.name} ${index + 1}`}
                  style={styles.photo}
                />
              ))}
            </div>

            {/* About */}
            <div style={styles.infoSection}>
              <h3 style={styles.infoTitle}>About This Place</h3>
              <p style={styles.infoText}>{selectedPlace.fullDesc}</p>
            </div>

            {/* Best time */}
            <div style={styles.infoSection}>
              <h3 style={styles.infoTitle}>🌤️ Best Time to Visit</h3>
              <p>
                <strong>Recommended:</strong> {selectedPlace.bestTime}
              </p>
              <p>
                <strong>Weather Info:</strong> {selectedPlace.weather}
              </p>
            </div>

            {/* Transport */}
            <div style={styles.infoSection}>
              <h3 style={styles.infoTitle}>🚗 How to Reach</h3>
              <div style={styles.transportGrid}>
                <div style={styles.transportItem}>
                  <div style={styles.transportLabel}>✈️ By Air</div>
                  <div>{selectedPlace.transportation.byAir}</div>
                </div>
                <div style={styles.transportItem}>
                  <div style={styles.transportLabel}>🚂 By Train</div>
                  <div>{selectedPlace.transportation.byTrain}</div>
                </div>
                <div style={styles.transportItem}>
                  <div style={styles.transportLabel}>🛣️ By Road</div>
                  <div>{selectedPlace.transportation.byRoad}</div>
                </div>
                <div style={styles.transportItem}>
                  <div style={styles.transportLabel}>🚌 Local Transport</div>
                  <div>{selectedPlace.transportation.localTransport}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EastIndia;
