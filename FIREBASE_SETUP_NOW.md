# 🔥 Firebase Setup - Step by Step

## ⚠️ Error You're Seeing:

```
FirebaseError: Installations: Missing App configuration value: "projectId"
```

**Cause:** Firebase environment variables not configured yet.

---

## ✅ Quick Fix (5 Minutes)

### **Step 1: Create Firebase Project**

1. Go to: https://console.firebase.google.com/
2. Click **"Add project"**
3. Enter name: `skarpa-discounts` (or any name)
4. Disable Google Analytics (optional)
5. Click **"Create project"**

### **Step 2: Create Firestore Database**

1. In left sidebar: **Build** → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select location (e.g., `europe-west`)
5. Click **"Enable"**

### **Step 3: Get Your Config**

1. Click ⚙️ (Settings) icon → **Project settings**
2. Scroll to **"Your apps"** section
3. Click **Web icon** `</>`
4. Enter app nickname: `skarpa-web`
5. Click **"Register app"**
6. Copy the `firebaseConfig` values

### **Step 4: Create .env.local File**

Create file `.env.local` in your project root:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=skarpa-discounts.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=skarpa-discounts
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=skarpa-discounts.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Admin Panel Password
NEXT_PUBLIC_ADMIN_PASSWORD=admin747
```

**Replace the values** with your actual Firebase config!

### **Step 5: Restart Dev Server**

```bash
# Stop current server (Ctrl+C)
npm run dev
```

---

## 🎯 Verify Setup

### 1. Check Console Logs

After restarting, you should see:
```
✅ Firebase initialized successfully
```

Instead of:
```
⚠️ Firebase not configured
```

### 2. Test Homepage

1. Visit: http://localhost:3000
2. Allow location when prompted
3. Check console for:
```
✓ Starting location capture...
✓ Location obtained with accuracy: XX meters
✅ Visitor location stored with ID: abc123
```

### 3. Test Admin Panel

1. Visit: http://localhost:3000/admin
2. If Firebase not configured, you'll see setup instructions
3. If configured, you'll see login screen
4. Password: `admin747`

---

## 🚨 Common Issues

### Issue: Still getting Firebase error after setup

**Solution:**
1. Check `.env.local` file exists in ROOT directory (not in `app/`)
2. Verify NO quotes around values
3. Restart dev server: `npm run dev`
4. Clear browser cache

### Issue: Can't find .env.local file

**Solution:**
```bash
# Create in project root
cd C:\Users\User\Desktop\skarpa-final
notepad .env.local
# Paste config and save
```

### Issue: Wrong .env.local location

**Correct:**
```
skarpa-final/
├── .env.local          ✅ HERE
├── app/
├── package.json
```

**Wrong:**
```
skarpa-final/
├── app/
│   ├── .env.local      ❌ NOT HERE
```

---

## 🎯 What Happens Now

### **Without Firebase (Current State):**
- ✅ Homepage works fine
- ✅ Products display normally
- ✅ Search works
- ✅ Explore works
- ⚠️ Location captured but NOT stored
- ❌ Admin panel shows setup notice
- Console shows: `⚠️ Firebase not configured`

### **With Firebase (After Setup):**
- ✅ Everything works
- ✅ Location data stored in Firestore
- ✅ Admin panel shows map with visitors
- ✅ Statistics and analytics work
- Console shows: `✅ Firebase initialized successfully`

---

## 📋 Quick Checklist

- [ ] Created Firebase project
- [ ] Created Firestore database (test mode)
- [ ] Got Firebase config values
- [ ] Created `.env.local` in project ROOT
- [ ] Pasted all Firebase variables
- [ ] Added admin password
- [ ] Restarted dev server
- [ ] Checked console for success message
- [ ] Tested homepage location capture
- [ ] Tested admin panel

---

## 🎉 Alternative: Skip Firebase (Temporary)

If you want to test without Firebase:

The app will work fine! It will:
- ✅ Capture location data
- ✅ Log to console
- ❌ Just won't store in database
- ⚠️ Admin panel will show setup notice

Location data will appear in console like:
```
📍 Location captured (not stored): {
  lat: 41.7151,
  lng: 44.8271,
  city: "Tbilisi"
}
```

---

## 📞 Need Help?

1. See `QUICK_START_GEOLOCATION.md` - Full Firebase setup guide
2. See `firebase.config.template.txt` - Template for .env.local
3. Check browser console for specific errors
4. Visit: http://localhost:3000/admin - Will show setup instructions

---

**TL;DR:**
1. Create Firebase project → Get config
2. Create `.env.local` in root → Paste config
3. Restart server → Done! ✅

