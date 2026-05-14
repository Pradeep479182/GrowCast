import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import type { User as FirebaseUser } from 'firebase/auth'
import { useAuthStore } from '@/store/authStore'
import { authService } from '@/Services/authService'
import SplashScreen from '@/Pages/SplashScreen'
import Login from '@/Pages/Login'
import Register from '@/Pages/Register'
import Dashboard from '@/Pages/Dashboard'
import PlantScanner from '@/Pages/PlantScanner'
import ScanResults from '@/Pages/ScanResult'
import WeatherForecast from '@/Pages/WeaterForecast'
import NotificationsCenter from '@/Pages/NotificationCenter'
import PlantDiary from '@/Pages/PlantDiary'
import Profile from '@/Pages/Profile'
import LanguageSettings from '@/Pages/LanuageSettings'
import './App.css'

const App: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [showSplash, setShowSplash] = useState(true)
  const { user, setUser, setLoading: setAuthLoading } = useAuthStore()

  useEffect(() => {
    const showApp = () => {
      setAuthLoading(false)
      setLoading(false)
      window.setTimeout(() => setShowSplash(false), 1200)
    }

    let unsubscribe = () => {}

    try {
      unsubscribe = authService.onAuthStateChanged((firebaseUser: FirebaseUser | null) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || '',
            photoURL: firebaseUser.photoURL || '',
          })
        } else {
          setUser(null)
        }

        showApp()
      })
    } catch (error) {
      console.warn('Firebase auth is unavailable:', error)
      setUser(null)
      showApp()
    }

    const fallbackTimer = window.setTimeout(() => {
      showApp()
    }, 2000)

    return () => {
      window.clearTimeout(fallbackTimer)
      unsubscribe()
    }
  }, [setUser, setAuthLoading])

  if (loading || showSplash) {
    return <SplashScreen />
  }

  return (
    <Router>
      <Routes>
        {!user ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/scanner" element={<PlantScanner />} />
            <Route path="/scan-results/:id" element={<ScanResults />} />
            <Route path="/weather" element={<WeatherForecast />} />
            <Route path="/notifications" element={<NotificationsCenter />} />
            <Route path="/diary" element={<PlantDiary />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/language" element={<LanguageSettings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

export default App
