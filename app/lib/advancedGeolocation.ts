/**
 * Advanced Geolocation Techniques for Maximum Accuracy
 */

import { LocationData } from './geolocation';

/**
 * Kalman Filter for GPS smoothing
 * Reduces noise and provides more accurate position
 */
class KalmanFilter {
  private variance: number;
  private minAccuracy: number;

  constructor(variance: number = 1, minAccuracy: number = 1) {
    this.variance = variance;
    this.minAccuracy = minAccuracy;
  }

  filter(
    lat: number,
    lng: number,
    accuracy: number,
    previousLat?: number,
    previousLng?: number,
    previousVariance?: number
  ): { lat: number; lng: number; variance: number } {
    if (!previousLat || !previousLng) {
      return { lat, lng, variance: accuracy * accuracy };
    }

    const variance = previousVariance || this.variance;
    const timeGain = variance / (variance + accuracy * accuracy);

    const filteredLat = previousLat + timeGain * (lat - previousLat);
    const filteredLng = previousLng + timeGain * (lng - previousLng);
    const newVariance = (1 - timeGain) * variance;

    return {
      lat: filteredLat,
      lng: filteredLng,
      variance: newVariance
    };
  }
}

/**
 * Continuous position tracking with watchPosition
 * Provides real-time updates as device moves
 */
export class ContinuousLocationTracker {
  private watchId: number | null = null;
  private positions: GeolocationPosition[] = [];
  private kalmanFilter: KalmanFilter;
  private maxPositions: number = 5;
  private bestPosition: GeolocationPosition | null = null;

  constructor() {
    this.kalmanFilter = new KalmanFilter();
  }

  /**
   * Start watching position
   */
  start(
    onUpdate: (position: GeolocationPosition) => void,
    onError?: (error: GeolocationPositionError) => void
  ): void {
    if (this.watchId !== null) {
      console.warn('Already tracking position');
      return;
    }

    console.log('Starting continuous location tracking...');

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        this.positions.push(position);
        
        // Keep only recent positions
        if (this.positions.length > this.maxPositions) {
          this.positions.shift();
        }

        // Update best position
        if (!this.bestPosition || position.coords.accuracy < this.bestPosition.coords.accuracy) {
          this.bestPosition = position;
          console.log('New best position found:', position.coords.accuracy, 'meters');
        }

        // Apply Kalman filter for smoothing
        const smoothed = this.getSmoothPosition();
        if (smoothed) {
          onUpdate(smoothed);
        }
      },
      (error) => {
        console.error('Watch position error:', error);
        onError?.(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }
    );
  }

  /**
   * Stop watching position
   */
  stop(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
      console.log('Stopped continuous tracking');
    }
  }

  /**
   * Get smoothed position using Kalman filter
   */
  private getSmoothPosition(): GeolocationPosition | null {
    if (this.positions.length === 0) return null;
    
    const latest = this.positions[this.positions.length - 1];
    if (this.positions.length === 1) return latest;

    const previous = this.positions[this.positions.length - 2];
    
    const filtered = this.kalmanFilter.filter(
      latest.coords.latitude,
      latest.coords.longitude,
      latest.coords.accuracy,
      previous.coords.latitude,
      previous.coords.longitude
    );

    // Create new position with filtered coordinates
    return {
      ...latest,
      coords: {
        ...latest.coords,
        latitude: filtered.lat,
        longitude: filtered.lng,
        accuracy: Math.sqrt(filtered.variance)
      }
    };
  }

  /**
   * Get the best (most accurate) position recorded
   */
  getBestPosition(): GeolocationPosition | null {
    return this.bestPosition;
  }

  /**
   * Get average of all recent positions
   */
  getAveragePosition(): GeolocationPosition | null {
    if (this.positions.length === 0) return null;

    const sum = this.positions.reduce(
      (acc, pos) => ({
        lat: acc.lat + pos.coords.latitude,
        lng: acc.lng + pos.coords.longitude,
        acc: acc.acc + pos.coords.accuracy
      }),
      { lat: 0, lng: 0, acc: 0 }
    );

    const count = this.positions.length;
    const latest = this.positions[this.positions.length - 1];

    return {
      ...latest,
      coords: {
        ...latest.coords,
        latitude: sum.lat / count,
        longitude: sum.lng / count,
        accuracy: sum.acc / count
      }
    };
  }
}

/**
 * Use Google Maps Geolocation API for better IP-based accuracy
 * Requires API key but provides city-block level accuracy
 */
export const getGoogleMapsLocation = async (
  apiKey: string
): Promise<Partial<LocationData>> => {
  try {
    const response = await fetch(
      `https://www.googleapis.com/geolocation/v1/geolocate?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          considerIp: true,
        }),
      }
    );

    const data = await response.json();

    if (data.location) {
      return {
        latitude: data.location.lat,
        longitude: data.location.lng,
        accuracy: data.accuracy,
      };
    }

    throw new Error('No location in response');
  } catch (error) {
    console.error('Google Maps Geolocation failed:', error);
    return {};
  }
};

/**
 * Validate coordinates to ensure they're reasonable
 */
export const validateCoordinates = (
  lat: number,
  lng: number
): { isValid: boolean; reason?: string } => {
  // Check if coordinates are in valid ranges
  if (lat < -90 || lat > 90) {
    return { isValid: false, reason: 'Latitude out of range' };
  }
  if (lng < -180 || lng > 180) {
    return { isValid: false, reason: 'Longitude out of range' };
  }

  // Check if coordinates are not null island (0, 0)
  if (lat === 0 && lng === 0) {
    return { isValid: false, reason: 'Null Island coordinates' };
  }

  return { isValid: true };
};

/**
 * Calculate distance between two coordinates (in meters)
 * Uses Haversine formula
 */
export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

/**
 * Reverse geocoding to verify location accuracy
 * Uses Nominatim (OpenStreetMap) - free, no API key needed
 */
export const reverseGeocode = async (
  lat: number,
  lng: number
): Promise<{
  city?: string;
  country?: string;
  region?: string;
  address?: string;
}> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'Skarpa-Discount-App/1.0'
        }
      }
    );

    const data = await response.json();

    return {
      city: data.address?.city || data.address?.town || data.address?.village,
      country: data.address?.country,
      region: data.address?.state || data.address?.region,
      address: data.display_name
    };
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
    return {};
  }
};

/**
 * Enhanced location with continuous tracking and Kalman filtering
 */
export const getEnhancedLocation = async (
  duration: number = 5000
): Promise<GeolocationPosition | null> => {
  return new Promise((resolve) => {
    const tracker = new ContinuousLocationTracker();
    let resolved = false;

    tracker.start(
      (position) => {
        console.log('Position update:', {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        console.error('Tracking error:', error);
        if (!resolved) {
          resolved = true;
          tracker.stop();
          resolve(null);
        }
      }
    );

    // Stop tracking after duration and return best position
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        const bestPosition = tracker.getBestPosition();
        tracker.stop();
        
        console.log('Enhanced location tracking complete');
        console.log('Best position:', bestPosition?.coords.accuracy, 'meters');
        
        resolve(bestPosition);
      }
    }, duration);
  });
};

/**
 * Outlier detection - remove positions that are too far from average
 */
export const removeOutliers = (
  positions: GeolocationPosition[],
  threshold: number = 1000 // meters
): GeolocationPosition[] => {
  if (positions.length < 3) return positions;

  // Calculate center point
  const avgLat = positions.reduce((sum, p) => sum + p.coords.latitude, 0) / positions.length;
  const avgLng = positions.reduce((sum, p) => sum + p.coords.longitude, 0) / positions.length;

  // Filter out positions that are too far from center
  return positions.filter(pos => {
    const distance = calculateDistance(
      avgLat,
      avgLng,
      pos.coords.latitude,
      pos.coords.longitude
    );
    return distance < threshold;
  });
};

/**
 * Weighted average based on accuracy
 * Gives more weight to more accurate readings
 */
export const getWeightedAveragePosition = (
  positions: GeolocationPosition[]
): GeolocationPosition | null => {
  if (positions.length === 0) return null;
  if (positions.length === 1) return positions[0];

  // Remove outliers first
  const filtered = removeOutliers(positions);
  
  // Calculate weights (inverse of accuracy - more accurate = higher weight)
  const weights = filtered.map(p => 1 / (p.coords.accuracy || 1));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  // Calculate weighted average
  const avgLat = filtered.reduce((sum, p, i) => 
    sum + p.coords.latitude * (weights[i] / totalWeight), 0
  );
  const avgLng = filtered.reduce((sum, p, i) => 
    sum + p.coords.longitude * (weights[i] / totalWeight), 0
  );
  const avgAcc = filtered.reduce((sum, p, i) => 
    sum + p.coords.accuracy * (weights[i] / totalWeight), 0
  );

  const latest = filtered[filtered.length - 1];
  
  return {
    ...latest,
    coords: {
      ...latest.coords,
      latitude: avgLat,
      longitude: avgLng,
      accuracy: avgAcc
    }
  };
};

