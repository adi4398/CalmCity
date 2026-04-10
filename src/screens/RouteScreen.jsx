import React, { useEffect, useState } from 'react';
import { ArrowLeft, Navigation, Leaf, Car, Clock } from 'lucide-react';
import { GoogleMap } from '@react-google-maps/api';
import { calculateScores } from '../utils/scoring';

const defaultCenter = { lat: 37.7749, lng: -122.4194 }; // SF Center

export default function RouteScreen({ setCurrentScreen, destination, calmMode, parkingNeeded }) {
  const [scores, setScores] = useState({ calmScore: 0, parkingScore: 0, totalSmartScore: 0 });

  useEffect(() => {
    // Simulate calculating the "Smart Combo"
    setScores(calculateScores());
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Real Google Map Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}>
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={defaultCenter}
          zoom={13}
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
      </div>

      {/* Header */}
      <div style={{ padding: '24px 24px 12px 24px', display: 'flex', alignItems: 'center' }}>
        <button onClick={() => setCurrentScreen('home')} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', padding: '8px', zIndex: 10 }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ marginLeft: '12px', fontSize: '20px' }}>To: {destination || 'Downtown'}</h2>
      </div>

      {/* Route Cards */}
      <div style={{ padding: '0 24px', marginTop: 'auto', marginBottom: '24px', zIndex: 10 }}>
        
        {/* Smart Combo Feature (Unique Innovation) */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '16px', border: '1px solid var(--accent-calm)', background: 'var(--bg-glass-solid)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: 'var(--accent-calm-glow)', padding: '6px', borderRadius: '50%', marginRight: '8px' }}>
                <Leaf color="var(--accent-calm)" size={16} />
              </div>
              <h3 style={{ fontSize: '18px', color: 'var(--accent-calm)', fontWeight: 600 }}>Calm Parking Route</h3>
            </div>
            <div style={{ background: 'var(--accent-calm)', color: 'white', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
              BEST
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', gap: '8px' }}>
            {/* Calm Score */}
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>{scores.calmScore}%</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Calmness</div>
            </div>
            {/* Parking Score */}
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>{scores.parkingScore}%</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Parking Match</div>
            </div>
            {/* Smart Score */}
            <div style={{ flex: 1, background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(59,130,246,0.2))', borderRadius: '12px', padding: '12px', textAlign: 'center', border: '1px solid var(--accent-calm-glow)' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent-calm)' }}>{scores.totalSmartScore}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-main)' }}>Smart Score</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontSize: '13px', marginBottom: '16px' }}>
            <Clock size={14} style={{ marginRight: '6px' }}/> 22 min  ·  Guaranteed Parking Spot at 4th Ave
          </div>

          <button 
            className="btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            onClick={() => setCurrentScreen('navigation')}
          >
            <Navigation size={18} style={{ marginRight: '8px' }}/>
            Start Navigation
          </button>
        </div>

        {/* Fast Route Comparison */}
        <div className="glass-panel" style={{ padding: '16px', opacity: 0.8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-main)' }}>Fastest Route</h4>
              <div style={{ fontSize: '12px', color: '#ff9800', marginTop: '4px' }}>High traffic · Loud noise</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '18px', fontWeight: 600 }}>18 min</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Limited parking</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
