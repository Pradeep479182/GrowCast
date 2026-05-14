import React from 'react'
import { motion } from 'framer-motion'
import Card from './Card'
import LoadingSpinner from './LoadingSpinner'
import { Cloud, Droplets, Wind, Eye } from 'lucide-react'
import type { WeatherData } from '@/Services/weaterService'

interface WeatherDisplayProps {
  weather: WeatherData | null
  isLoading: boolean
  error?: string | null
  onRetry?: () => void
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weather, isLoading, error, onRetry }) => {
  if (isLoading) {
    return (
      <Card>
        <LoadingSpinner message="Fetching weather..." />
      </Card>
    )
  }

  if (!weather) {
    return (
      <Card>
        <div className="text-center space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            {error || 'Unable to fetch weather data'}
          </p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="text-sm font-semibold text-eco-green hover:underline"
            >
              Retry weather
            </button>
          )}
        </div>
      </Card>
    )
  }

  const weatherItems = [
    { icon: Droplets, label: 'Humidity', value: `${weather.humidity}%` },
    { icon: Wind, label: 'Wind Speed', value: `${weather.windSpeed} km/h` },
    { icon: Eye, label: 'Pressure', value: `${weather.pressure} mb` },
    { icon: Cloud, label: 'Feels Like', value: `${weather.feelsLike}°C` },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <div className="mb-6">
          <h2 className="heading-md mb-2">Weather Update</h2>
          <p className="text-gray-600 dark:text-gray-400">{weather.city}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="text-6xl font-bold text-gradient mb-2">
              {weather.temp}°C
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {weather.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {weatherItems.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 dark:bg-white/10 p-4 rounded-lg"
              >
                <item.icon className="w-6 h-6 text-eco-green mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.label}
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {weather.alerts && weather.alerts.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-white/10">
            {weather.alerts.map((alert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-3 rounded-lg ${
                  alert.severity === 'high'
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                    : 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
                }`}
              >
                {alert.message}
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  )
}

export default WeatherDisplay
