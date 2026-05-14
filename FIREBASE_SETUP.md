# Firebase Project Setup Guide for GrowCast

## Overview
This guide explains how to create a Firebase project and connect it to GrowCast.

Project files already wired for Firebase:
- src/Services/firebaseConfig.ts
- src/Services/authService.ts
- env.example

## 1. Create Firebase Project
1. Open Firebase Console.
2. Click Create project.
3. Enter project name (example: growcast-14d16).
4. Continue and finish project creation.

## 2. Add a Web App
1. Open Project settings.
2. In Your apps, click Add app and choose Web.
3. Register app.
4. Copy the Firebase config values:
   - apiKey
   - authDomain
   - projectId
   - storageBucket
   - messagingSenderId
   - appId
   - measurementId

## 3. Configure Environment Variables
1. Create a local .env file in project root.
2. Copy variable names from env.example.
3. Fill Firebase values in .env:
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_AUTH_DOMAIN
   - VITE_FIREBASE_PROJECT_ID
   - VITE_FIREBASE_STORAGE_BUCKET
   - VITE_FIREBASE_MESSAGING_SENDER_ID
   - VITE_FIREBASE_APP_ID
   - VITE_FIREBASE_MEASUREMENT_ID

Note:
- Keep .env local only. Do not commit secrets.
- .gitignore should include .env and .env.* with !.env.example.

## 4. Enable Authentication
1. Go to Firebase Console > Authentication > Sign-in method.
2. Enable Email/Password.
3. Enable Google (optional, supported by app login).

## 5. Create Firestore Database
1. Go to Firestore Database.
2. Click Create database.
3. Choose location.
4. Start in test mode for initial development.

Suggested starter Firestore rules:

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow create: if request.auth != null && request.auth.uid == userId;
      allow read, update, delete: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 6. Create Storage Bucket
1. Go to Firebase Storage.
2. Click Get started.
3. Choose location and create the bucket.

## 7. Install Dependencies
If not already installed:

```bash
npm install firebase
```

## 8. Run the App
1. Restart your Vite dev server after editing .env.
2. Open the app and go to Register.
3. Create a new account.
4. Confirm user doc appears in Firestore users collection.

## 9. Verification Checklist
- Firebase config values are set in .env.
- Email/Password auth is enabled.
- Firestore is created.
- Storage bucket is created.
- Register and login both succeed.

## 10. Common Issues
- Firebase is not configured:
  - Check all VITE_FIREBASE values are set and not placeholders.
- Login fails:
  - Confirm Email/Password provider is enabled.
- Firestore permission denied:
  - Confirm authenticated user and rules are correct.
- Env changes not applied:
  - Restart dev server.
