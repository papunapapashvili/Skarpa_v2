/**
 * Ultra-Accurate Geolocation Strategy
 * Combines multiple techniques for maximum precision
 */

import { LocationData, storeVisitorLocation, getSessionId } from './geolocation';
import {
  ContinuousLocationTracker,
  getEnhancedLocation,
  validateCoordinates,
  reverseGeocode,
  getWeightedAveragePosition
} from './advancedGeolocation';

/**
 * Ultra-accurate location capture
 * Uses continuous tracking + Kalman filtering + weighted averaging
 */
export const captureUltraAccurateLocation = async (): Promise<boolean> => {
  try {
    const sessionId = getSessionId();
    
    console.log('🎯 Starting ULTRA-ACCURATE location capture...');
    console.log('⏱️  This will take 5-10 seconds for maximum accuracy');

    // Method 1: Use continuous tracking with Kalman filter (5 seconds)
    const enhancedPosition = await getEnhancedLocation(5000);
    
    if (!enhancedPosition) {
      throw new Error('Enhanced location failed');
    }

    // Validate coordinates
    const validation = validateCoordinates(
      enhancedPosition.coords.latitude,
      enhancedPosition.coords.longitude
    );

    if (!validation.isValid) {
      console.error('Invalid coordinates:', validation.reason);
      throw new Error(validation.reason);
    }

    console.log('✅ GPS Lock achieved!');
    console.log('📍 Coordinates:', {
      lat: enhancedPosition.coords.latitude.toFixed(6),
      lng: enhancedPosition.coords.longitude.toFixed(6),
      accuracy: enhancedPosition.coords.accuracy.toFixed(1) + 'm'
    });

    // Get reverse geocoding for verification
    const geocoded = await reverseGeocode(
      enhancedPosition.coords.latitude,
      enhancedPosition.coords.longitude
    );

    console.log('🏙️  Location verified:', geocoded.city || 'Unknown city');

    // Prepare location data
    const locationData: LocationData = {
      latitude: enhancedPosition.coords.latitude,
      longitude: enhancedPosition.coords.longitude,
      accuracy: enhancedPosition.coords.accuracy,
      city: geocoded.city,
      country: geocoded.country,
      region: geocoded.region,
      timestamp: new Date(),
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : ''
    };

    // Store in Firestore
    await storeVisitorLocation(locationData, sessionId);
    
    console.log('💾 Ultra-accurate location stored!');
    console.log('🎉 Accuracy:', enhancedPosition.coords.accuracy.toFixed(1), 'meters');

    return true;
  } catch (error) {
    console.error('❌ Ultra-accurate location capture failed:', error);
    return false;
  }
};

/**
 * Multi-sample ultra-accurate capture
 * Takes multiple readings over time and uses weighted average
 */
export const captureMultiSampleLocation = async (
  samples: number = 5,
  delayBetweenSamples: number = 2000
): Promise<boolean> => {
  try {
    const sessionId = getSessionId();
    const positions: GeolocationPosition[] = [];

    console.log(`🎯 Starting ${samples}-sample location capture...`);
    console.log(`⏱️  Total time: ~${(samples * delayBetweenSamples) / 1000} seconds`);

    for (let i = 0; i < samples; i++) {
      console.log(`📡 Sample ${i + 1}/${samples}...`);
      
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            resolve,
            reject,
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0
            }
          );
        });

        positions.push(position);
        console.log(`  ✓ Got position with ${position.coords.accuracy.toFixed(1)}m accuracy`);

        // If we get very high accuracy, we can stop early
        if (position.coords.accuracy < 20 && positions.length >= 2) {
          console.log(`  🎯 Excellent accuracy achieved! Stopping early.`);
          break;
        }

        // Wait before next sample
        if (i < samples - 1) {
          await new Promise(resolve => setTimeout(resolve, delayBetweenSamples));
        }
      } catch (error) {
        console.warn(`  ⚠️  Sample ${i + 1} failed:`, error);
      }
    }

    if (positions.length === 0) {
      throw new Error('No valid positions obtained');
    }

    // Use weighted average based on accuracy
    const finalPosition = getWeightedAveragePosition(positions);
    
    if (!finalPosition) {
      throw new Error('Could not calculate weighted average');
    }

    console.log('📊 Weighted average calculated from', positions.length, 'samples');
    console.log('📍 Final coordinates:', {
      lat: finalPosition.coords.latitude.toFixed(6),
      lng: finalPosition.coords.longitude.toFixed(6),
      accuracy: finalPosition.coords.accuracy.toFixed(1) + 'm'
    });

    // Reverse geocode for verification
    const geocoded = await reverseGeocode(
      finalPosition.coords.latitude,
      finalPosition.coords.longitude
    );

    const locationData: LocationData = {
      latitude: finalPosition.coords.latitude,
      longitude: finalPosition.coords.longitude,
      accuracy: finalPosition.coords.accuracy,
      city: geocoded.city,
      country: geocoded.country,
      region: geocoded.region,
      timestamp: new Date(),
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : ''
    };

    await storeVisitorLocation(locationData, sessionId);
    
    console.log('✅ Multi-sample location stored successfully!');
    return true;
  } catch (error) {
    console.error('❌ Multi-sample capture failed:', error);
    return false;
  }
};

/**
 * Choose best location strategy based on device capabilities
 */
export const captureOptimalLocation = async (): Promise<boolean> => {
  // Check if on mobile device
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

  // Check if on WiFi (more accurate)
  const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
  const isWiFi = connection?.type === 'wifi' || connection?.effectiveType === '4g';

  console.log('📱 Device type:', isMobile ? 'Mobile' : 'Desktop');
  console.log('📶 Connection:', isWiFi ? 'WiFi/4G' : 'Unknown');

  // Choose strategy based on capabilities
  if (isMobile && isWiFi) {
    // Best case: Mobile + WiFi = Use ultra-accurate continuous tracking
    console.log('🎯 Strategy: Ultra-accurate (continuous tracking)');
    return await captureUltraAccurateLocation();
  } else if (isMobile) {
    // Mobile but no WiFi: Use multi-sample for better accuracy
    console.log('🎯 Strategy: Multi-sample (3 samples)');
    return await captureMultiSampleLocation(3, 1500);
  } else {
    // Desktop: Use standard enhanced method
    console.log('🎯 Strategy: Enhanced (2 samples)');
    const { captureVisitorLocation } = await import('./geolocation');
    return await captureVisitorLocation();
  }
};

