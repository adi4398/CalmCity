import React from 'react';
import { ArrowLeft, Coffee, TreePine, HeartPulse, MapPin } from 'lucide-react';

export default function PanicScreen({ setCurrentScreen }) {
  const safeSpots = [
    { name: "Centennial Park", distance: "0.2 km", type: "Park", icon: TreePine, color: "var(--accent-calm)" },
    { name: "Quiet Corner Café", distance: "0.4 km", type: "Café", icon: Coffee, color: "#f59e0b" },
    { name: "City Library Rest Area", distance: "0.5 km", type: "Rest Area", icon: HeartPulse, color: "var(--accent-safe)" }
  ];

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
        <button onClick={() => setCurrentScreen('home')} style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: '12px', color: 'white', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ marginLeft: '16px', fontSize: '20px', color: 'var(--accent-panic)' }}>Safe Spaces Nearby</h2>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.5 }}>
          Feeling overwhelmed? That's completely okay. Here are some calm, safe spaces near you right now.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {safeSpots.map((spot, i) => {
          const Icon = spot.icon;
          return (
            <div key={i} className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center' }}>
              <div style={{ background: `rgba(255,255,255,0.05)`, padding: '12px', borderRadius: '50%', marginRight: '16px' }}>
                <Icon color={spot.color} size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{spot.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <span style={{ marginRight: '8px' }}>{spot.type}</span>
                  <MapPin size={12} style={{ marginRight: '4px' }}/> {spot.distance}
                </div>
              </div>
              <button style={{ 
                background: spot.color, color: 'white', border: 'none', 
                padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer'
              }}>
                Go
              </button>
            </div>
          )
        })}
      </div>
      
    </div>
  );
}
