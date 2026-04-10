import React, { useState, useEffect } from 'react';
import { ArrowLeft, Car, ShieldCheck } from 'lucide-react';

const SF_CENTER = { lat: 37.7749, lng: -122.4194 };

export default function ParkingScreen({ setCurrentScreen, destination }) {
  const [parkingSpots, setParkingSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!window.google) {
      setLoading(false);
      return;
    }

    const service = new window.google.maps.places.PlacesService(document.createElement('div'));
    
    // We search for parking near a default center for the demo (or use geocoded destination)
    const request = {
      location: SF_CENTER,
      radius: '1500',
      type: ['parking']
    };

    service.nearbySearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
        // Map real places to our Fake Smart Logic attributes
        const augmentedSpots = results.slice(0, 5).map(place => {
          // Generate simulated dynamic data for the real places
          const availableSpots = Math.floor(Math.random() * 50) + 1;
          const isFree = Math.random() > 0.7; // 30% chance it's free
          const price = isFree ? "Free" : `$${Math.floor(Math.random() * 5) + 2}/hr`;
          const distanceCalc = (Math.random() * 1.5 + 0.1).toFixed(1) + " km"; // Fake distance relative to user
          
          return {
            id: place.place_id,
            name: place.name,
            distance: distanceCalc,
            available: availableSpots,
            price: price,
            rating: place.rating
          };
        });
        setParkingSpots(augmentedSpots.sort((a,b) => b.available - a.available));
      }
      setLoading(false);
    });
  }, [destination]);

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
        <button onClick={() => setCurrentScreen('home')} style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: '12px', color: 'white', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ marginLeft: '16px', fontSize: '20px', color: 'var(--text-main)' }}>Parking</h2>
      </div>

      {destination && (
        <div style={{ marginBottom: '24px', padding: '16px', background: 'var(--accent-parking-glow)', borderRadius: '12px', border: '1px solid var(--accent-parking)' }}>
          <div style={{ color: 'var(--text-main)', fontSize: '14px', fontWeight: 600 }}>Showing spots near:</div>
          <div style={{ color: 'var(--text-main)', fontSize: '18px', fontWeight: 700 }}>{destination}</div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {parkingSpots.map((spot, i) => (
          <div key={i} className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{spot.name}</h3>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{spot.distance} away</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}>
                {spot.price}
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Car color={spot.available > 10 ? 'var(--accent-calm)' : '#f59e0b'} size={18} style={{ marginRight: '8px' }}/>
                <span style={{ fontSize: '14px', color: spot.available > 10 ? 'var(--accent-calm)' : '#f59e0b', fontWeight: 600 }}>
                  {spot.available} spots available
                </span>
              </div>
              <button className="btn-parking" style={{ 
                color: 'white', border: 'none', padding: '8px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, cursor: 'pointer'
              }}>
                Reserve
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
