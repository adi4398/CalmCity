import React, { useState, useEffect } from 'react';
import { ArrowUp, MapPin, X, AlertOctagon } from 'lucide-react';
import { GoogleMap } from '@react-google-maps/api';

const defaultCenter = { lat: 37.7749, lng: -122.4194 }; // SF Center

export default function NavigationScreen({ setCurrentScreen, destination }) {
  const [distance, setDistance] = useState("4.2 km");
  const [eta, setEta] = useState("22 min");

  // Fake active routing
  useEffect(() => {
    const timer = setInterval(() => {
      setDistance((prev) => {
        let val = parseFloat(prev);
        if(val > 0.1) return (val - 0.1).toFixed(1) + " km";
        return "Arriving soon";
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Driving Map View Placeholder */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}>
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={defaultCenter}
          zoom={18} // closer zoom for navigation
          options={{
            disableDefaultUI: true,
            styles: [
              { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
              { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
              { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
              { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
              { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
              { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
              { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }
            ]
          }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, transparent, var(--bg-deep))', pointerEvents: 'none' }}></div>
      </div>

      {/* Top Banner: Driving Instructions */}
      <div className="glass-panel" style={{ margin: '16px', padding: '24px', display: 'flex', alignItems: 'center', background: 'var(--bg-glass-solid)', border: '2px solid var(--accent-calm)' }}>
        <ArrowUp size={48} color="var(--accent-calm)" style={{ marginRight: '16px' }} />
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Continue straight</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>on Calm Avenue for 1.2 km</p>
        </div>
      </div>

      {/* Floating Panic Button */}
      <button 
        className="btn-panic"
        style={{ 
          position: 'absolute', right: '16px', top: '130px', 
          width: '56px', height: '56px', borderRadius: '28px', border: 'none',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          cursor: 'pointer', zIndex: 10
        }}
        onClick={() => setCurrentScreen('panic')}
      >
        <span style={{ fontSize: '10px', color: 'white', fontWeight: 'bold' }}>PANIC</span>
      </button>

      {/* Spacer to push bottom section down */}
      <div style={{ flex: 1 }}></div>

      {/* Bottom Panel: ETA & Actions */}
      <div className="glass-panel" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0, padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>{eta}</div>
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>
              <span style={{ color: 'var(--accent-calm)', fontWeight: 600, marginRight: '8px' }}>{distance}</span>
              {' · '} Your guaranteed parking awaits
            </div>
          </div>
          
          {/* End Route */}
          <button 
            onClick={() => setCurrentScreen('home')}
            style={{ 
              background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border-glass)', 
              width: '48px', height: '48px', borderRadius: '24px', 
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              color: 'var(--text-main)', cursor: 'pointer'
            }}
          >
            <X size={24} />
          </button>
        </div>

        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: '40%', height: '100%', background: 'var(--accent-calm)' }}></div>
        </div>
      </div>

    </div>
  );
}
