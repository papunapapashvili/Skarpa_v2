# 🚀 Admin Panel - Quick Reference

## 📍 Access

**URL**: `http://localhost:3000/admin` (or `/admin` in production)  
**Default Password**: `admin123`

## 🔐 Setup Checklist

- [ ] Firebase configured in `.env.local`
- [ ] Firestore database created
- [ ] Admin password set (or using default)
- [ ] Dev server running (`npm run dev`)
- [ ] Visit homepage to generate test data

## 🎯 What You'll See

### Login Screen
```
┌────────────────────────┐
│     🔒 Admin Panel     │
│                        │
│  [Password Input]      │
│  [  Sign In  ]         │
└────────────────────────┘
```

### Dashboard Layout
```
┌─────────────────────────────────────────┐
│  Visitor Analytics     [Refresh][Logout] │
├─────────────────────────────────────────┤
│ [Total] [Sessions] [Countries] [Updated]│
├─────────────────────────────────────────┤
│                                          │
│          🗺️ MAP WITH MARKERS             │
│                                          │
├─────────────────────────────────────────┤
│ Top Countries    │   Top Cities          │
├─────────────────────────────────────────┤
│        Recent Visitors Table             │
└─────────────────────────────────────────┘
```

## 📊 Features

### Statistics Cards (Top)
- **Total Visits**: All visitor records
- **Unique Sessions**: Different browser sessions  
- **Countries**: Geographic diversity
- **Last Updated**: Refresh timestamp

### Interactive Map (Center)
- 📍 Blue markers = visitor locations
- Click marker → See details popup
- Auto-zoom to fit all markers
- Drag to pan, scroll to zoom

### Analytics Tables (Bottom)
- 🌍 Top 10 countries by visits
- 🏙️ Top 10 cities by visits
- 📊 Progress bars show percentages

### Recent Visitors (Bottom)
- Last 20 visitors
- Location, coordinates, IP, timestamp
- Sortable and searchable

## 🔑 Password Options

### Option 1: Use Default
Just login with `admin123`

### Option 2: Custom Password
Add to `.env.local`:
```bash
NEXT_PUBLIC_ADMIN_PASSWORD=your_password_here
```
Restart server: `npm run dev`

### Option 3: Production Security
Replace with proper auth (NextAuth, Firebase Auth)

## 🗺️ Map Marker Details

Click any marker to see:
```
┌─────────────────────┐
│  Visitor Details    │
├─────────────────────┤
│ City: Tbilisi       │
│ Country: Georgia    │
│ Region: Tbilisi     │
│ Coordinates:        │
│  Lat: 41.7151       │
│  Lng: 44.8271       │
│ Accuracy: ±20m      │
│ IP: 95.137.xxx.xxx  │
│ Session: session_...│
│                     │
│ 1/13/2025, 10:30 AM │
└─────────────────────┘
```

## 🔄 Common Actions

### Refresh Data
1. Click **Refresh** button (top right)
2. Wait for spinner to stop
3. All data updates automatically

### Logout
1. Click **Logout** button
2. Returns to login screen
3. Clears authentication

### View Specific Visitor
1. Click blue marker on map
2. Popup shows details
3. Click outside to close

### Analyze Trends
1. Check Top Countries table
2. Review Top Cities table
3. See Recent Visitors for latest

## 📱 Mobile View

On mobile devices:
- Login form: Full width
- Stats cards: Stack vertically
- Map: Full width, touch controls
- Tables: Horizontal scroll

## 🐛 Quick Fixes

### Can't Login
- Check password in `.env.local`
- Restart dev server
- Clear browser cache

### Map Not Showing
- Check browser console
- Verify Leaflet CSS imported
- Refresh page

### No Visitors
- Visit homepage first (generates data)
- Check Firebase connection
- Verify Firestore rules

### Markers Missing
- Check if coordinates exist
- Verify data in Firestore Console
- Refresh dashboard

## 📁 File Structure

```
app/
├── admin/
│   ├── page.tsx              # Main admin dashboard
│   ├── layout.tsx            # Admin layout
│   └── components/
│       ├── LoginForm.tsx     # Password login
│       └── VisitorsMap.tsx   # Leaflet map
├── lib/
│   ├── firebase.ts           # Firebase config
│   ├── geolocation.ts        # Location capture
│   └── visitorsService.ts    # Firestore queries
└── hooks/
    └── useGeolocation.ts     # Location hook
```

## 🎨 Customization

### Change Colors
Edit `app/admin/page.tsx`:
- Stats cards: `bg-blue-100` → `bg-purple-100`
- Buttons: `bg-blue-600` → `bg-green-600`

### Adjust Limits
Edit visitor counts:
```typescript
getAllVisitors(500)  // Show 500 instead of 1000
```

### Add Export
Add button to export CSV:
```typescript
const exportCSV = () => {
  const csv = /* generate CSV */;
  download(csv, 'visitors.csv');
};
```

## 🔒 Security Checklist

Before Production:
- [ ] Change default password
- [ ] Use environment-specific passwords
- [ ] Enable HTTPS
- [ ] Update Firestore rules
- [ ] Add rate limiting
- [ ] Implement proper auth (NextAuth)
- [ ] Add audit logging
- [ ] Remove console.logs

## 📊 Data Queries Available

In `app/lib/visitorsService.ts`:

```typescript
// Get all visitors
getAllVisitors(limit?)

// Get visitor stats
getVisitorStats()

// Filter by date
getVisitorsByDateRange(start, end)

// Filter by country
getVisitorsByCountry(country)
```

## 🎯 Next Steps

1. **Test Admin Panel**
   - Login at `/admin`
   - Check if map loads
   - Verify statistics

2. **Generate Test Data**
   - Visit homepage
   - Allow location access
   - Return to admin

3. **Customize**
   - Change password
   - Adjust styling
   - Add features

4. **Deploy**
   - Set production password
   - Configure Firebase
   - Test in production

## 📞 Quick Support

**Issue**: Can't see map  
**Fix**: Check Leaflet CSS in `globals.css`

**Issue**: No data showing  
**Fix**: Visit homepage first, then refresh admin

**Issue**: Login fails  
**Fix**: Check `.env.local` and restart server

---

**🎉 Admin Panel Ready!**

👉 Go to: `http://localhost:3000/admin`  
🔑 Password: `admin123`

