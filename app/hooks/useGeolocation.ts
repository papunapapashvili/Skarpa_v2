'use client';

import { useState, useEffect } from 'react';
import { captureVisitorLocation } from '../lib/geolocation';

export const useGeolocation = () => {
  const [isLocationCaptured, setIsLocationCaptured] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const captureLocation = async () => {
      try {
        // Check if location was already captured in this session
        const captured = sessionStorage.getItem('location_captured');
        
        if (captured) {
          setIsLocationCaptured(true);
          setLoading(false);
          return;
        }

        // Capture location
        const success = await captureVisitorLocation();
        
        if (success) {
          setIsLocationCaptured(true);
          sessionStorage.setItem('location_captured', 'true');
        } else {
          setError('Failed to capture location');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Geolocation error:', err);
      } finally {
        setLoading(false);
      }
    };

    captureLocation();
  }, []);

  return { isLocationCaptured, error, loading };
};

