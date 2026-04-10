import React from 'react';
import { useJsApiLoader } from '@react-google-maps/api';

const libraries = ['places'];

export default function MapWrapper({ children }) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "", // Load from .env
    libraries
  });

  if (loadError) {
    return (
      <div style={{ padding: '24px', color: 'var(--accent-panic)' }}>
        Map cannot be loaded right now, sorry.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div style={{ padding: '24px', color: 'var(--text-muted)' }}>
        Loading Map Ecosystem...
      </div>
    );
  }

  return children;
}
