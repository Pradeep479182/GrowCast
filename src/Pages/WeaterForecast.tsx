import React from 'react'
import { motion } from 'framer-motion'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const WeatherForecast: React.FC = () => {
  const navigate = useNavigate()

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
        <Card>
          <p className="text-center py-8 text-gray-600 dark:text-gray-400">
            Weather forecast feature coming soon
          </p>
        </Card>
      </div>
    </motion.div>
  )
}

export default WeatherForecast