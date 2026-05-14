import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Button from '@/Components/Button'
import WeatherDisplay from '@/Components/WeaterDisplay'
import { weatherService } from '@/Services/weaterService'
import type { WeatherData } from '@/Services/weaterService'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const WeatherForecast: React.FC = () => {
  const navigate = useNavigate()
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = async () => {
    setLoading(true)
    setError(null)

    const loadFallbackWeather = async (message: string) => {
      try {
        const weatherData = await weatherService.getCurrentWeatherByCity('Colombo')
        setWeather(weatherData)
        setError(message)
      } catch (fallbackError) {
        console.error('Weather fallback error:', fallbackError)
        setWeather(null)
        setError('Unable to fetch weather. Check location permission and OpenWeather API key.')
      } finally {
        setLoading(false)
      }
    }

    if (!navigator.geolocation) {
      await loadFallbackWeather('Geolocation is unavailable. Showing Colombo weather instead.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const weatherData = await weatherService.getCurrentWeather(
            position.coords.latitude,
            position.coords.longitude
          )
          setWeather(weatherData)
          setError(null)
        } catch (weatherError) {
          console.error('Weather fetch error:', weatherError)
          await loadFallbackWeather('Unable to fetch current location weather. Showing Colombo weather instead.')
        } finally {
          setLoading(false)
        }
      },
      async (geoError) => {
        console.error('Geolocation error:', geoError)
        await loadFallbackWeather('Location permission was blocked. Showing Colombo weather instead.')
      }
    )
  }

  useEffect(() => {
    fetchWeather()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-eco-light dark:bg-eco-dark p-6"
    >
      <header className="mb-8 flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="heading-md">Weather Forecast</h1>
      </header>

      <div className="max-w-4xl mx-auto">
        <WeatherDisplay
          weather={weather}
          isLoading={loading}
          error={error}
          onRetry={fetchWeather}
        />
      </div>
    </motion.div>
  )
}

export default WeatherForecast
