import React from 'react';
import { Search, MapPin, Target, Leaf, Car } from 'lucide-react';

export default function HomeScreen({ 
  setCurrentScreen, 
  destination, setDestination, 
  calmMode, setCalmMode, 
  parkingNeeded, setParkingNeeded 
}) {
  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div style={{ marginTop: '20px', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px', background: 'linear-gradient(to right, var(--text-main), var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          CalmCity
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Navigate smartly. Breathe easily.</p>
      </div>

      {/* Search Box */}
      <div className="glass-panel" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
          <Target color="var(--accent-parking)" size={20} style={{ marginRight: '12px' }}/>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Current Location</div>
            <div style={{ fontWeight: 500 }}>My Location</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <MapPin color="var(--accent-panic)" size={20} style={{ marginRight: '12px' }}/>
          <input 
            type="text" 
            placeholder="Where to?" 
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'white',
              fontSize: '16px',
              width: '100%',
              outline: 'none',
              fontFamily: 'var(--font-body)'
            }}
          />
        </div>
      </div>

      {/* Toggles */}
      <div style={{ marginBottom: 'auto' }}>
        <h3 style={{ marginBottom: '16px', color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Preferences</h3>
        
        {/* Calm Mode Toggle */}
        <div className="glass-panel" 
             onClick={() => setCalmMode(!calmMode)}
             style={{ 
               padding: '16px', 
               display: 'flex', 
               justifyContent: 'space-between',
               alignItems: 'center',
               marginBottom: '12px',
               cursor: 'pointer',
               border: calmMode ? '1px solid var(--accent-calm)' : '1px solid var(--border-glass)'
             }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ background: calmMode ? 'var(--accent-calm-glow)' : 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '50%', marginRight: '12px' }}>
              <Leaf color={calmMode ? 'var(--accent-calm)' : 'var(--text-muted)'} size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 500, color: calmMode ? 'var(--accent-calm)' : 'white' }}>Calm Mode</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Avoid crowd & noise</div>
            </div>
          </div>
          <div style={{ 
            width: '40px', height: '24px', borderRadius: '12px', 
            background: calmMode ? 'var(--accent-calm)' : 'var(--border-glass)',
            position: 'relative', transition: 'all 0.3s'
          }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', background: 'white',
              position: 'absolute', top: '3px', left: calmMode ? '19px' : '3px',
              transition: 'all 0.3s'
            }} />
          </div>
        </div>

        {/* Parking Needed Toggle */}
        <div className="glass-panel" 
             onClick={() => setParkingNeeded(!parkingNeeded)}
             style={{ 
               padding: '16px', 
               display: 'flex', 
               justifyContent: 'space-between',
               alignItems: 'center',
               cursor: 'pointer',
               border: parkingNeeded ? '1px solid var(--accent-parking)' : '1px solid var(--border-glass)'
             }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ background: parkingNeeded ? 'var(--accent-parking-glow)' : 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '50%', marginRight: '12px' }}>
              <Car color={parkingNeeded ? 'var(--accent-parking)' : 'var(--text-muted)'} size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 500, color: parkingNeeded ? 'var(--accent-parking)' : 'white' }}>Parking Needed</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Find spots near destination</div>
            </div>
          </div>
          <div style={{ 
            width: '40px', height: '24px', borderRadius: '12px', 
            background: parkingNeeded ? 'var(--accent-parking)' : 'var(--border-glass)',
            position: 'relative', transition: 'all 0.3s'
          }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', background: 'white',
              position: 'absolute', top: '3px', left: parkingNeeded ? '19px' : '3px',
              transition: 'all 0.3s'
            }} />
          </div>
        </div>
      </div>

      <button 
        className="btn-primary" 
        style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        onClick={() => setCurrentScreen('route')}
      >
        <Search size={20} style={{ marginRight: '8px' }}/>
        Find Best Route
      </button>

    </div>
  );
}
