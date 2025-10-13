import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: Date;
  city?: string;
  country?: string;
  region?: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface VisitorData {
  locationData: LocationData;
  visitTimestamp: unknown;
  sessionId: string;
  pageUrl: string;
}

/**
 * Get user's geolocation using browser's Geolocation API with enhanced accuracy
 */
export const getUserLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    // Try with high accuracy settings
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    };

    // First attempt with high accuracy
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location obtained with accuracy:', position.coords.accuracy, 'meters');
        resolve(position);
      },
      (error) => {
        console.warn('High accuracy failed, trying normal accuracy:', error);
        
        // Fallback: Try without high accuracy
        navigator.geolocation.getCurrentPosition(
          (position) => {
            console.log('Location obtained (normal accuracy):', position.coords.accuracy, 'meters');
            resolve(position);
          },
          (finalError) => reject(finalError),
          {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0
          }
        );
      },
      options
    );
  });
};

/**
 * Watch user's position for more accurate results
 */
export const watchUserLocation = (
  onSuccess: (position: GeolocationPosition) => void,
  onError: (error: GeolocationPositionError) => void
): number => {
  if (!navigator.geolocation) {
    throw new Error('Geolocation is not supported by this browser.');
  }

  return navigator.geolocation.watchPosition(
    onSuccess,
    onError,
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }
  );
};

/**
 * Get location details from IP (fallback method)
 * Tries multiple IP geolocation services for better accuracy
 */
export const getLocationFromIP = async (): Promise<Partial<LocationData>> => {
  // Try multiple services for better accuracy
  const services = [
    {
      name: 'ipapi.co',
      fetch: async () => {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        return {
          latitude: data.latitude,
          longitude: data.longitude,
          city: data.city,
          country: data.country_name,
          region: data.region,
          ipAddress: data.ip
        };
      }
    },
    {
      name: 'ip-api.com',
      fetch: async () => {
        const response = await fetch('http://ip-api.com/json/');
        const data = await response.json();
        if (data.status === 'success') {
          return {
            latitude: data.lat,
            longitude: data.lon,
            city: data.city,
            country: data.country,
            region: data.regionName,
            ipAddress: data.query
          };
        }
        throw new Error('IP-API request failed');
      }
    },
    {
      name: 'ipwhois.app',
      fetch: async () => {
        const response = await fetch('https://ipwhois.app/json/');
        const data = await response.json();
        return {
          latitude: data.latitude,
          longitude: data.longitude,
          city: data.city,
          country: data.country,
          region: data.region,
          ipAddress: data.ip
        };
      }
    }
  ];

  // Try each service until one succeeds
  for (const service of services) {
    try {
      console.log(`Trying IP geolocation service: ${service.name}`);
      const result = await service.fetch();
      console.log(`Successfully got location from ${service.name}:`, result);
      return result;
    } catch (error) {
      console.warn(`${service.name} failed:`, error);
    }
  }
  
  console.error('All IP geolocation services failed');
  return {};
};

/**
 * Store visitor location data in Firestore
 */
export const storeVisitorLocation = async (
  locationData: LocationData,
  sessionId?: string
): Promise<string | null> => {
  // Check if Firebase is configured
  if (!isFirebaseConfigured() || !db) {
    console.warn('⚠️ Firebase not configured. Location data not stored.');
    console.warn('📝 To enable location storage, configure Firebase in .env.local');
    console.log('📍 Location captured (not stored):', {
      lat: locationData.latitude,
      lng: locationData.longitude,
      city: locationData.city
    });
    return null;
  }

  try {
    const visitorData: VisitorData = {
      locationData,
      visitTimestamp: serverTimestamp(),
      sessionId: sessionId || generateSessionId(),
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    };

    const docRef = await addDoc(collection(db, 'visitors'), visitorData);
    console.log('✅ Visitor location stored with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error storing visitor location:', error);
    return null;
  }
};

/**
 * Generate a unique session ID
 */
export const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get or create session ID from localStorage
 */
export const getSessionId = (): string => {
  if (typeof window === 'undefined') return generateSessionId();
  
  const existingSessionId = localStorage.getItem('visitor_session_id');
  
  if (existingSessionId) {
    return existingSessionId;
  }
  
  const newSessionId = generateSessionId();
  localStorage.setItem('visitor_session_id', newSessionId);
  return newSessionId;
};

/**
 * Get multiple location readings and average them for better accuracy
 */
export const getAverageLocation = async (samples: number = 3): Promise<GeolocationPosition | null> => {
  const positions: GeolocationPosition[] = [];
  
  for (let i = 0; i < samples; i++) {
    try {
      const position = await getUserLocation();
      positions.push(position);
      
      // If we get a very accurate reading (< 50m), use it immediately
      if (position.coords.accuracy < 50) {
        console.log('High accuracy position found:', position.coords.accuracy, 'meters');
        return position;
      }
      
      // Wait a bit between readings
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.warn(`Location reading ${i + 1} failed:`, error);
    }
  }

  if (positions.length === 0) return null;

  // Find the most accurate position
  const bestPosition = positions.reduce((best, current) => 
    current.coords.accuracy < best.coords.accuracy ? current : best
  );

  console.log(`Best position out of ${positions.length} readings:`, bestPosition.coords.accuracy, 'meters');
  return bestPosition;
};

/**
 * Main function to capture and store visitor location with enhanced accuracy
 */
export const captureVisitorLocation = async (): Promise<boolean> => {
  try {
    const sessionId = getSessionId();
    let locationData: Partial<LocationData> = {
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : ''
    };

    try {
      console.log('Starting location capture with enhanced accuracy...');
      
      // Try to get accurate location from browser (with multiple samples)
      const position = await getAverageLocation(2); // Take 2 samples for better accuracy
      
      if (position) {
        locationData = {
          ...locationData,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date()
        };
        
        console.log('Using GPS location:', {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      } else {
        throw new Error('No GPS position available');
      }
    } catch (geoError) {
      console.warn('Browser geolocation failed, falling back to IP location:', geoError);
      
      // Fallback to IP-based location
      const ipLocation = await getLocationFromIP();
      locationData = {
        ...locationData,
        ...ipLocation,
        timestamp: new Date()
      };
      
      console.log('Using IP-based location:', ipLocation);
    }

    // Only store if we have valid location data
    if (locationData.latitude && locationData.longitude) {
      await storeVisitorLocation(locationData as LocationData, sessionId);
      console.log('Location stored successfully');
      return true;
    }

    console.warn('No valid location data to store');
    return false;
  } catch (error) {
    console.error('Error capturing visitor location:', error);
    return false;
  }
};

