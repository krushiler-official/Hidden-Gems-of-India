import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import indiaMap from '../photo/indiamap.png'; // replace with your map path
import bgImage from '../photo/hero-bg.jpg'; // 🔹 add your background image here

const Explore = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const navigate = useNavigate();

  const regions = {
    north: {
      name: 'North India',
      states: ['Punjab', 'Haryana', 'Delhi', 'Himachal Pradesh', 'Uttarakhand', 'Uttar Pradesh']
    },
    south: {
      name: 'South India',
      states: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana']
    },
    east: {
      name: 'East India',
      states: ['West Bengal', 'Odisha', 'Jharkhand', 'Bihar']
    },
    west: {
      name: 'West India',
      states: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa']
    },
    northeast: {
      name: 'North-East India',
      states: ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Tripura', 'Sikkim']
    }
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
      backgroundColor: 'rgba(0,0,0,0.55)', // 🔹 dark overlay for readability
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
    },
    content: {
      flex: '1',
      padding: '2rem',
      textAlign: 'center',
      paddingBottom: '4rem',
    },
    heading: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#ffeb3b',
      marginBottom: '1rem',
      textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
    },
    description: {
      fontSize: '1.2rem',
      color: '#eee',
      maxWidth: '650px',
      margin: '0 auto 2rem auto',
      lineHeight: '1.6',
      textShadow: '1px 1px 5px rgba(0,0,0,0.6)',
    },
    mapWrapper: {
      position: 'relative',
      display: 'inline-block',
    },
    mapImage: {
      width: '600px',
      maxWidth: '90%',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
    },
    regionMarker: {
      position: 'absolute',
      color: '#fff',
      padding: '6px 12px',
      borderRadius: '6px',
      fontSize: '12px',
      cursor: 'pointer',
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.3s ease',
      zIndex: 2,
      fontWeight: 'bold',
      boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
    },
    regionInfo: {
      position: 'absolute',
      backgroundColor: 'rgba(255,255,255,0.95)',
      color: '#333',
      padding: '1rem',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
      width: '250px',
      textAlign: 'left',
      zIndex: 3,
    }
  };

  // Marker positions on India map
  const markers = {
    north: { top: '20%', left: '45%' },
    west: { top: '45%', left: '30%' },
    east: { top: '45%', left: '65%' },
    south: { top: '75%', left: '50%' },
    northeast: { top: '30%', left: '75%' }
  };

  // Info panel opposite positioning
  const infoPanelPosition = {
    north: { bottom: '5%', left: '50%', transform: 'translateX(-50%)' }, // below
    south: { top: '5%', left: '50%', transform: 'translateX(-50%)' },   // above
    east: { top: '50%', left: '5%', transform: 'translateY(-50%)' },    // left
    west: { top: '50%', right: '5%', transform: 'translateY(-50%)' },   // right
    northeast: { top: '50%', left: '5%', transform: 'translateY(-50%)' } // left
  };

  // 🔹 Unique colors for each region button
  const regionColors = {
    north: '#e53935',     // red
    south: '#1e88e5',     // blue
    east: '#43a047',      // green
    west: '#fbc02d',      // yellow
    northeast: '#8e24aa', // purple
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <Header />
        <div style={styles.content}>
          <h1 style={styles.heading}>Explore India by Regions</h1>
          <p style={styles.description}>
            Hover or click on any region to explore its hidden gems, unique cultures, and breathtaking destinations.  
            Discover the diverse beauty of India from North to South, East to West!
          </p>

          <div style={styles.mapWrapper}>
            {/* Background Map */}
            <img src={indiaMap} alt="India Map" style={styles.mapImage} />

            {/* Region markers */}
            {Object.keys(markers).map((regionKey) => (
              <div
                key={regionKey}
                style={{
                  ...styles.regionMarker,
                  top: markers[regionKey].top,
                  left: markers[regionKey].left,
                  backgroundColor: regionColors[regionKey],
                  transform: hoveredRegion === regionKey ? 'scale(1.2) translate(-50%, -50%)' : 'translate(-50%, -50%)',
                }}
                onMouseEnter={() => setHoveredRegion(regionKey)}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => {
                  const routeMap = {
                    north: '/north-india',
                    south: '/south-india',
                    east: '/east-india',
                    west: '/west-india',
                    northeast: '/northeast-india'
                  };
                  navigate(routeMap[regionKey]);
                }}
              >
                {regions[regionKey].name.split(' ')[0]}
              </div>
            ))}

            {/* Floating Info Panel */}
            {hoveredRegion && (
              <div
                style={{
                  ...styles.regionInfo,
                  ...infoPanelPosition[hoveredRegion],
                }}
              >
                <h3>{regions[hoveredRegion].name}</h3>
                <p><strong>States:</strong> {regions[hoveredRegion].states.join(', ')}</p>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Explore;
