import { initializeApp } from 'firebase/app'
import type { FirebaseApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import type { Auth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import type { Firestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import type { FirebaseStorage } from 'firebase/storage'
import { getMessaging, isSupported } from 'firebase/messaging'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const requiredConfigValues = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.storageBucket,
  firebaseConfig.messagingSenderId,
  firebaseConfig.appId,
]

export const hasFirebaseConfig = requiredConfigValues.every(
  (value) => typeof value === 'string' && value.length > 0 && !value.startsWith('your_'),
)

export const firebaseConfigError =
  'Firebase is not configured. Create a .env file from env.example and add your real VITE_FIREBASE_* values.'

export const app: FirebaseApp | null = hasFirebaseConfig ? initializeApp(firebaseConfig) : null
export const auth: Auth | null = app ? getAuth(app) : null
export const db: Firestore | null = app ? getFirestore(app) : null
export const storage: FirebaseStorage | null = app ? getStorage(app) : null

export const requireFirebaseAuth = () => {
  if (!auth) {
    throw new Error(firebaseConfigError)
  }

  return auth
}

export const requireFirestore = () => {
  if (!db) {
    throw new Error(firebaseConfigError)
  }

  return db
}

export const requireFirebaseStorage = () => {
  if (!storage) {
    throw new Error(firebaseConfigError)
  }

  return storage
}

export const getFirebaseMessaging = async () => {
  if (typeof window === 'undefined' || !app) {
    return null
  }

  try {
    return (await isSupported()) ? getMessaging(app) : null
  } catch (error) {
    console.warn('Firebase messaging is unavailable:', error)
    return null
  }
}
