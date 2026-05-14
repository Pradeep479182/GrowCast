import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth'
import type { User } from 'firebase/auth'
import { requireFirebaseAuth, requireFirestore } from './firebaseConfig'
import { doc, setDoc } from 'firebase/firestore'

const googleProvider = new GoogleAuthProvider()

export const authService = {
  async register(email: string, password: string, displayName: string) {
    const auth = requireFirebaseAuth()
    const db = requireFirestore()
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(userCredential.user, { displayName })
    
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      email,
      displayName,
      createdAt: new Date(),
      preferences: {
        language: 'en',
        theme: 'light',
        notifications: true,
      },
    })

    return userCredential.user
  },

  async login(email: string, password: string) {
    const auth = requireFirebaseAuth()
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
  },

  async googleLogin() {
    const auth = requireFirebaseAuth()
    const db = requireFirestore()
    const result = await signInWithPopup(auth, googleProvider)
    const user = result.user

    await setDoc(
      doc(db, 'users', user.uid),
      {
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        updatedAt: new Date(),
      },
      { merge: true }
    )

    return user
  },

  async logout() {
    const auth = requireFirebaseAuth()
    await signOut(auth)
  },

  onAuthStateChanged(callback: (user: User | null) => void) {
    let auth
    try {
      auth = requireFirebaseAuth()
    } catch {
      callback(null)
      return () => {}
    }

    return onAuthStateChanged(auth, callback)
  },
}
