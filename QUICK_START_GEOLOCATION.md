# 🌍 Geolocation Feature - Quick Start

## ✅ What's Been Implemented

### Files Created:

1. **`app/lib/firebase.ts`** - Firebase initialization and configuration
2. **`app/lib/geolocation.ts`** - Geolocation capture and Firestore storage logic
3. **`app/hooks/useGeolocation.ts`** - React hook for easy geolocation integration
4. **`firebase.config.template.txt`** - Environment variables template

### Files Modified:

- **`app/modules/home/HomePage.tsx`** - Added geolocation hook to capture visitor location

## 🚀 Quick Setup (3 Steps)

### Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add project" → Enter name → Create
3. Go to "Firestore Database" → Create Database → Start in **test mode**

### Step 2: Get Firebase Config

1. In Firebase Console → Project Settings (⚙️)
2. Under "Your apps" → Click Web icon (</>)
3. Copy the config values

### Step 3: Add Environment Variables

Create `.env.local` file in root directory:

```bash
# Copy from firebase.config.template.txt and fill in your values
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123...
NEXT_PUBLIC_FIREBASE_APP_ID=1:123...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXX...
```

Then restart your dev server:
```bash
npm run dev
```

## 📊 How It Works

### Automatic Location Capture

When a visitor lands on the homepage:

1. **Browser Location Request**: Asks for permission to access precise GPS location
2. **If Allowed**: Stores accurate coordinates (latitude, longitude, accuracy)
3. **If Denied**: Falls back to IP-based location (city, country, region)
4. **Stores in Firestore**: Saves to `visitors` collection with session tracking

### Data Structure in Firestore

Collection: `visitors`

```json
{
  "locationData": {
    "latitude": 41.7151,
    "longitude": 44.8271,
    "accuracy": 20,
    "city": "Tbilisi",
    "country": "Georgia",
    "region": "Tbilisi",
    "ipAddress": "95.137.xxx.xxx",
    "userAgent": "Mozilla/5.0...",
    "timestamp": "2025-01-13T10:30:00.000Z"
  },
  "visitTimestamp": Timestamp,
  "sessionId": "session_1705145400_abc123xyz",
  "pageUrl": "https://yourdomain.com/"
}
```

### Session Management

- **First Visit**: Creates new session ID, stored in localStorage
- **Return Visit**: Reuses existing session ID
- **No Duplicates**: Uses sessionStorage to prevent multiple captures per session

## 🔍 Location-Based Features (Ready to Use)

The stored location data can be used for:

### 1. **Location-Based Search** (Future Feature)
```typescript
// Filter products by user's location
const nearbyProducts = products.filter(p => {
  const distance = calculateDistance(
    userLocation.latitude,
    userLocation.longitude,
    p.storeLocation.lat,
    p.storeLocation.lng
  );
  return distance < 50; // Within 50km
});
```

### 2. **Regional Promotions**
```typescript
// Show location-specific deals
if (userLocation.city === 'Tbilisi') {
  showTbilisiDeals();
}
```

### 3. **Analytics Dashboard**
- Visitor heatmap
- Geographic distribution
- Popular regions
- Traffic sources by location

## 🔒 Privacy & Security

### Firestore Rules (Production)

Update rules in Firebase Console → Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /visitors/{document=**} {
      allow create: if true;  // Allow visitor tracking
      allow read, update, delete: if request.auth != null;  // Admin only
    }
  }
}
```

### GDPR Compliance (Recommended)

Add a consent banner before capturing location:

```typescript
// In HomePage.tsx
const [hasConsent, setHasConsent] = useState(false);

// Only capture if user consents
useEffect(() => {
  if (hasConsent) {
    captureVisitorLocation();
  }
}, [hasConsent]);
```

## 📈 Testing Location Capture

### 1. Check Browser Console
```
✓ Visitor location stored with ID: xyz123
```

### 2. Check Firestore Console
- Firebase Console → Firestore Database
- Open `visitors` collection
- See newly added documents

### 3. Test Both Methods

**Allow Location:**
- Visit homepage
- Click "Allow" when browser asks for location
- Check Firestore → Should see accurate coordinates

**Deny Location:**
- Visit homepage (new incognito tab)
- Click "Block" for location permission
- Check Firestore → Should see IP-based location

## 🛠️ Advanced Usage

### Query Visitor Data

```typescript
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/app/lib/firebase';

// Get visitors from specific city
const getVisitorsByCity = async (city: string) => {
  const q = query(
    collection(db, 'visitors'),
    where('locationData.city', '==', city)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

// Get recent visitors (last 24h)
const getRecentVisitors = async () => {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const q = query(
    collection(db, 'visitors'),
    where('visitTimestamp', '>=', oneDayAgo)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};
```

### Get User Location Anywhere in App

```typescript
import { getUserLocation } from '@/app/lib/geolocation';

const MyComponent = () => {
  const handleLocationClick = async () => {
    try {
      const position = await getUserLocation();
      console.log('Lat:', position.coords.latitude);
      console.log('Lng:', position.coords.longitude);
    } catch (error) {
      console.error('Location error:', error);
    }
  };
};
```

## 📝 Environment Variables Checklist

- [ ] Created `.env.local` file
- [ ] Added all `NEXT_PUBLIC_FIREBASE_*` variables
- [ ] Verified values from Firebase Console
- [ ] Restarted development server
- [ ] Tested location capture
- [ ] Verified data in Firestore

## 🔗 Resources

- [Firebase Console](https://console.firebase.google.com/)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- See `GEOLOCATION_SETUP.md` for detailed documentation

## ❓ Troubleshooting

**Issue**: Firebase not initialized
- **Solution**: Check `.env.local` exists and contains all variables, restart server

**Issue**: Location permission denied
- **Solution**: Expected behavior - app will use IP-based location instead

**Issue**: No data in Firestore
- **Solution**: Check browser console for errors, verify Firestore rules allow writes

**Issue**: Build/runtime errors
- **Solution**: Ensure Firebase SDK is installed: `npm install firebase`

