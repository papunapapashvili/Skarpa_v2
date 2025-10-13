# Geolocation & Firebase Setup Guide

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "skarpa-discounts")
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2. Create Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose **Production mode** or **Test mode** (Test mode for development)
4. Select your preferred location
5. Click "Enable"

### 3. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click the **Web** icon (</>)
4. Register your app with a nickname
5. Copy the `firebaseConfig` object values

### 4. Configure Environment Variables

1. Create a `.env.local` file in the root directory
2. Copy contents from `.env.local.example`
3. Replace placeholder values with your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 5. Set Firestore Security Rules

In Firebase Console → Firestore Database → Rules, use these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write to visitors collection
    match /visitors/{document=**} {
      allow create: if true;  // Allow anonymous writes for tracking
      allow read: if request.auth != null;  // Only authenticated users can read
      allow update, delete: if request.auth != null;  // Only authenticated users can modify
    }
  }
}
```

### 6. Install Firebase Package

```bash
npm install firebase
```

## 📍 How Geolocation Works

### Data Collection Flow

1. **Page Load**: When user visits homepage, `useGeolocation` hook activates
2. **Location Request**: Browser requests user's permission for location access
3. **Primary Method**: Uses HTML5 Geolocation API for precise coordinates
4. **Fallback Method**: If permission denied, falls back to IP-based location (ipapi.co)
5. **Data Storage**: Location data is stored in Firestore `visitors` collection

### Data Stored

Each visitor record contains:

```typescript
{
  locationData: {
    latitude: number,
    longitude: number,
    accuracy: number,
    timestamp: Date,
    city?: string,
    country?: string,
    region?: string,
    ipAddress?: string,
    userAgent?: string
  },
  visitTimestamp: ServerTimestamp,
  sessionId: string,
  pageUrl: string
}
```

### Session Management

- **Session ID**: Unique identifier generated per browser session
- **Storage**: Stored in `localStorage` to track returning visitors
- **Session Storage**: Prevents duplicate location captures in same session

## 🔒 Privacy & Compliance

### User Consent

⚠️ **Important**: For GDPR/CCPA compliance, you should:

1. Display a cookie/privacy consent banner
2. Only capture location after user consent
3. Provide opt-out mechanism
4. Update your privacy policy

### Current Implementation

- Automatically captures location on page load
- Uses session storage to prevent duplicate captures
- Falls back to IP location if browser permission denied

### Recommended: Add Consent Banner

Update `HomePage.tsx` to only capture location after consent:

```typescript
const [hasConsent, setHasConsent] = useState(false);
const { isLocationCaptured } = useGeolocation(hasConsent);
```

## 📊 Querying Location Data

### View in Firebase Console

1. Go to Firestore Database
2. Click on `visitors` collection
3. View individual visitor documents

### Query Examples

```typescript
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from './lib/firebase';

// Get all visitors from a specific city
const q = query(
  collection(db, 'visitors'),
  where('locationData.city', '==', 'Tbilisi')
);
const snapshot = await getDocs(q);

// Get visitors from last 24 hours
const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
const recentVisitors = query(
  collection(db, 'visitors'),
  where('visitTimestamp', '>=', oneDayAgo)
);
```

## 🌍 Location-Based Features

### Future Enhancements

1. **Location-Based Search**
   - Filter products by proximity
   - Show nearby stores
   - Display local deals

2. **Analytics Dashboard**
   - Visitor heatmap
   - Geographic distribution
   - Popular regions

3. **Personalization**
   - Show products based on location
   - Display region-specific promotions
   - Currency/language preferences

## 🛠️ Troubleshooting

### Common Issues

1. **"Firebase not initialized"**
   - Check if `.env.local` exists
   - Verify all environment variables are set
   - Restart development server

2. **"Permission denied" for Firestore**
   - Update Firestore security rules
   - Check Firebase project settings

3. **Location not capturing**
   - Check browser console for errors
   - Verify HTTPS (required for geolocation)
   - Test with different browsers

4. **IP location fallback not working**
   - Check network connectivity
   - Verify ipapi.co is accessible
   - Consider alternative IP services

## 📝 Testing

### Test Location Capture

1. Open browser DevTools → Console
2. Visit homepage
3. Check for logs:
   - "Visitor location stored with ID: xxx"
4. Verify in Firebase Console → Firestore

### Test Fallback

1. Deny location permission in browser
2. Check if IP-based location is captured
3. Verify `ipAddress` field in Firestore

## 🚀 Production Deployment

### Before Going Live

1. ✅ Update Firestore security rules
2. ✅ Add privacy policy
3. ✅ Implement consent mechanism
4. ✅ Set up Firebase in production mode
5. ✅ Configure environment variables in hosting platform
6. ✅ Test location capture in production

### Environment Variables in Vercel/Netlify

Add all `NEXT_PUBLIC_FIREBASE_*` variables to your deployment platform's environment settings.

