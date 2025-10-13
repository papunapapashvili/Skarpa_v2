import { collection, getDocs, query, orderBy, limit, where, Timestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export interface VisitorLocation {
  id: string;
  locationData: {
    latitude: number;
    longitude: number;
    accuracy?: number;
    city?: string;
    country?: string;
    region?: string;
    ipAddress?: string;
    userAgent?: string;
    timestamp?: Date;
  };
  visitTimestamp: {
    toDate?: () => Date;
  } | null;
  sessionId: string;
  pageUrl: string;
}

/**
 * Fetch all visitors from Firestore
 */
export const getAllVisitors = async (limitCount: number = 1000): Promise<VisitorLocation[]> => {
  if (!isFirebaseConfigured() || !db) {
    console.warn('⚠️ Firebase not configured. Cannot fetch visitors.');
    return [];
  }

  try {
    const visitorsRef = collection(db, 'visitors');
    const q = query(visitorsRef, orderBy('visitTimestamp', 'desc'), limit(limitCount));
    
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as VisitorLocation));
  } catch (error) {
    console.error('Error fetching visitors:', error);
    return [];
  }
};

/**
 * Get visitors within a date range
 */
export const getVisitorsByDateRange = async (
  startDate: Date,
  endDate: Date
): Promise<VisitorLocation[]> => {
  if (!isFirebaseConfigured() || !db) {
    console.warn('⚠️ Firebase not configured. Cannot fetch visitors.');
    return [];
  }

  try {
    const visitorsRef = collection(db, 'visitors');
    const q = query(
      visitorsRef,
      where('visitTimestamp', '>=', Timestamp.fromDate(startDate)),
      where('visitTimestamp', '<=', Timestamp.fromDate(endDate)),
      orderBy('visitTimestamp', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as VisitorLocation));
  } catch (error) {
    console.error('Error fetching visitors by date:', error);
    return [];
  }
};

/**
 * Get visitors by country
 */
export const getVisitorsByCountry = async (country: string): Promise<VisitorLocation[]> => {
  if (!isFirebaseConfigured() || !db) {
    console.warn('⚠️ Firebase not configured. Cannot fetch visitors.');
    return [];
  }

  try {
    const visitorsRef = collection(db, 'visitors');
    const q = query(
      visitorsRef,
      where('locationData.country', '==', country),
      orderBy('visitTimestamp', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as VisitorLocation));
  } catch (error) {
    console.error('Error fetching visitors by country:', error);
    return [];
  }
};

/**
 * Get statistics about visitors
 */
export const getVisitorStats = async () => {
  try {
    const visitors = await getAllVisitors();
    
    const countries = new Map<string, number>();
    const cities = new Map<string, number>();
    const sessions = new Set<string>();
    
    visitors.forEach(visitor => {
      if (visitor.locationData.country) {
        countries.set(
          visitor.locationData.country,
          (countries.get(visitor.locationData.country) || 0) + 1
        );
      }
      if (visitor.locationData.city) {
        cities.set(
          visitor.locationData.city,
          (cities.get(visitor.locationData.city) || 0) + 1
        );
      }
      if (visitor.sessionId) {
        sessions.add(visitor.sessionId);
      }
    });
    
    return {
      totalVisits: visitors.length,
      uniqueSessions: sessions.size,
      countries: Array.from(countries.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      cities: Array.from(cities.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10), // Top 10 cities
    };
  } catch (error) {
    console.error('Error getting visitor stats:', error);
    return {
      totalVisits: 0,
      uniqueSessions: 0,
      countries: [],
      cities: []
    };
  }
};

