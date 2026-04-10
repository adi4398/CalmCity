import React from 'react';
import { Home, Map as MapIcon, Navigation, AlertTriangle, ParkingSquare } from 'lucide-react';

export default function BottomNav({ currentScreen, setCurrentScreen }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'route', icon: MapIcon, label: 'Route' },
    { id: 'parking', icon: ParkingSquare, label: 'Park' },
    { id: 'panic', icon: AlertTriangle, label: 'Safe' }
  ];

  return (
    <div style={{
      position: 'absolute',
      bottom: '16px',
      left: '16px',
      right: '16px',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 0',
      zIndex: 100
    }} className="glass-panel">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (
          <div 
            key={item.id}
            onClick={() => setCurrentScreen(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              color: isActive ? 'var(--accent-calm)' : 'var(--text-muted)',
              transition: 'color 0.2s'
            }}
          >
            <Icon size={24} style={{ marginBottom: '4px' }} />
            <span style={{ fontSize: '12px', fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
