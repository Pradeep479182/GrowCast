import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { usePlantStore } from '@/store/plantStore'
import { weatherService } from '@/Services/weaterService'
import type { WeatherData } from '@/Services/weaterService'
import type { Plant } from '@/store/plantStore'
import { plantService } from '@/Services/plantService'
import { authService } from '@/Services/authService'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import WeatherDisplay from '@/Components/WeaterDisplay'
import PlantCard from '@/Components/PlantCard'
import ThemeToggle from '@/Components/ThemeToggle'
import LoadingSpinner from '@/Components/LoadingSpinner'
import { Camera, LogOut, Settings } from 'lucide-react'

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const { setPlants } = usePlantStore()
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [weatherError, setWeatherError] = useState<string | null>(null)
  const [userPlants, setUserPlants] = useState<Plant[]>([])
  const [plantsLoading, setPlantsLoading] = useState(true)

  useEffect(() => {
    const fetchFallbackWeather = async () => {
      try {
        const weatherData = await weatherService.getCurrentWeatherByCity('Colombo')
        setWeather(weatherData)
        setWeatherError(null)
      } catch (error) {
        console.error('Weather fallback fetch error:', error)
        setWeatherError('Unable to fetch weather. Check location permission and OpenWeather API key.')
      } finally {
        setWeatherLoading(false)
      }
    }

    const initializeDashboard = async () => {
      // Get user location and fetch weather
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              setWeatherError(null)
              const weatherData = await weatherService.getCurrentWeather(
                position.coords.latitude,
                position.coords.longitude
              )
              setWeather(weatherData)
            } catch (error) {
              console.error('Weather fetch error:', error)
              setWeatherError('Unable to fetch current location weather. Showing Colombo weather instead.')
              await fetchFallbackWeather()
              return
            } finally {
              setWeatherLoading(false)
            }
          },
          (error) => {
            console.error('Geolocation error:', error)
            setWeatherError('Location permission was blocked. Showing Colombo weather instead.')
            fetchFallbackWeather()
          }
        )
      } else {
        setWeatherError('Geolocation is unavailable. Showing Colombo weather instead.')
        fetchFallbackWeather()
      }

      // Fetch user plants
      if (user?.uid) {
        try {
          const plants = await plantService.getUserPlants(user.uid)
          setUserPlants(plants)
          setPlants(plants)
        } catch (error) {
          console.error('Plants fetch error:', error)
        } finally {
          setPlantsLoading(false)
        }
      }
    }

    initializeDashboard()
  }, [user, setPlants])

  const handleLogout = async () => {
    try {
      await authService.logout()
      logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-eco-light dark:bg-eco-dark"
    >
      {/* Header */}
      <motion.header
        variants={itemVariants}
        className="glass-panel m-4 md:m-6 p-6 mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient">
            {t('dashboard.title', 'Dashboard')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t('dashboard.welcome', `Welcome back, ${user?.displayName || 'User'}`)}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleLogout}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 space-y-8 pb-8">
        {/* Weather Section */}
        <motion.div variants={itemVariants}>
          <WeatherDisplay
            weather={weather}
            isLoading={weatherLoading}
            error={weatherError}
            onRetry={() => {
              setWeatherLoading(true)
              setWeather(null)
              setWeatherError(null)
              weatherService.getCurrentWeatherByCity('Colombo')
                .then((weatherData) => setWeather(weatherData))
                .catch((error) => {
                  console.error('Weather retry error:', error)
                  setWeatherError('Unable to fetch weather. Check your OpenWeather API key.')
                })
                .finally(() => setWeatherLoading(false))
            }}
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Button
            onClick={() => navigate('/scanner')}
            className="w-full h-16 flex items-center justify-center gap-2 text-lg"
          >
            <Camera className="w-6 h-6" />
            {t('scanner.title', 'Scanner')}
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/diary')}
            className="w-full h-16 flex items-center justify-center gap-2 text-lg"
          >
            📔 {t('diary.title', 'Diary')}
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/notifications')}
            className="w-full h-16 flex items-center justify-center gap-2 text-lg"
          >
            🔔 {t('notifications.title', 'Alerts')}
          </Button>
        </motion.div>

        {/* My Plants */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="heading-md">{t('dashboard.myPlants', 'My Plants')}</h2>
            <Button size="sm" onClick={() => navigate('/scanner')}>
              + {t('dashboard.addPlant', 'Add Plant')}
            </Button>
          </div>

          {plantsLoading ? (
            <Card>
              <LoadingSpinner message="Loading your plants..." />
            </Card>
          ) : userPlants.length === 0 ? (
            <Card>
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {t('dashboard.noPlants', 'No plants yet. Start by scanning your first plant!')}
                </p>
                <Button onClick={() => navigate('/scanner')}>
                  <Camera className="w-4 h-4" />
                  {t('scanner.title', 'Scan Plant')}
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userPlants.map((plant, idx) => (
                <motion.div
                  key={plant.id}
                  variants={itemVariants}
                  transition={{ delay: idx * 0.05 }}
                >
                  <PlantCard plant={plant} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Dashboard
