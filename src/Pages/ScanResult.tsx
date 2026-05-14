import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Card from '@/Components/Card'
import LoadingSpinner from '@/Components/LoadingSpinner'
import Button from '@/Components/Button'
import { plantService } from '@/Services/plantService'
import type { Plant } from '@/store/plantStore'
import { ArrowLeft, Droplet, Sun, Leaf, AlertCircle } from 'lucide-react'

const ScanResults: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [plant, setPlant] = useState<Plant | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlant = async () => {
      if (id) {
        try {
          const plantData = await plantService.getPlant(id)
          setPlant(plantData)
        } catch (error) {
          console.error('Error fetching plant:', error)
        } finally {
          setLoading(false)
        }
      }
    }

    fetchPlant()
  }, [id])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const careSteps = plant?.careInstructions
    ?.split('\n')
    .map((step) => step.trim())
    .filter(Boolean) || []

  if (loading) {
    return (
      <motion.div className="min-h-screen bg-eco-light dark:bg-eco-dark flex items-center justify-center">
        <LoadingSpinner message="Loading plant details..." />
      </motion.div>
    )
  }

  if (!plant) {
    return (
      <motion.div className="min-h-screen bg-eco-light dark:bg-eco-dark flex items-center justify-center">
        <Card>
          <p>Plant not found</p>
          <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-eco-light dark:bg-eco-dark p-4 md:p-6"
    >
      <motion.header variants={itemVariants} className="mb-8 flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="heading-md">Scan Results</h1>
      </motion.header>

      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div variants={itemVariants}>
          <Card>
            <img
              src={plant.imageUrl}
              alt={plant.name}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h2 className="heading-md mb-2">{plant.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{plant.scientificName}</p>
            {typeof plant.confidence === 'number' && (
              <p className="text-sm font-semibold text-eco-green mb-4">
                Identification confidence: {plant.confidence}%
              </p>
            )}
            {plant.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {plant.description}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <div className="text-3xl font-bold text-gradient mb-2">{plant.healthScore}%</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Health Score</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg flex items-center gap-2">
                <Droplet className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm font-semibold">{plant.wateringSchedule}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Watering</p>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-lg flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm font-semibold">{plant.sunlightNeeds}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Sunlight</p>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <div className="text-3xl font-bold text-eco-green mb-2">{plant.climateCompatibility}%</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Climate Fit</p>
              </div>
            </div>

            {plant.diseaseStatus !== 'Healthy' && (
              <motion.div
                variants={itemVariants}
                className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg mb-6 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-600 dark:text-red-400">Health Alert</p>
                  <p className="text-sm text-red-600/80 dark:text-red-400/80">
                    {plant.diseaseStatus}
                    {typeof plant.diseaseConfidence === 'number' && ` (${plant.diseaseConfidence}% confidence)`}
                  </p>
                </div>
              </motion.div>
            )}

            {plant.diseaseStatus === 'Healthy' && (
              <motion.div
                variants={itemVariants}
                className="bg-eco-green/10 border border-eco-green/20 p-4 rounded-lg mb-6"
              >
                <p className="font-semibold text-eco-green">No major disease detected</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Keep following the care steps below and monitor for yellowing, leaf spots, wilting, or pests.
                </p>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-eco-green" />
                  Soil Type
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{plant.soilType}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-gray-600 dark:text-gray-400">{plant.notes || 'No notes yet'}</p>
              </div>
            </div>

            {careSteps.length > 0 && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <h3 className="font-semibold mb-3">How to solve it step by step</h3>
                <div className="space-y-2">
                  {careSteps.map((step, index) => (
                    <p
                      key={`${step}-${index}`}
                      className="rounded-lg bg-white/5 p-3 text-sm text-gray-700 dark:text-gray-300"
                    >
                      {step}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="flex gap-4">
          <Button onClick={() => navigate('/diary')} className="flex-1">
            Add to Diary
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="flex-1"
          >
            Back to Dashboard
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ScanResults
