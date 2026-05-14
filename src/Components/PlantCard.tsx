import React from 'react'
import { motion } from 'framer-motion'
import type { Plant } from '@/store/plantStore'
import Card from './Card'
import { Trash2, Edit2, Droplet, Sun } from 'lucide-react'

interface PlantCardProps {
  plant: Plant
  onDelete?: (id: string) => void
  onEdit?: (plant: Plant) => void
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onDelete, onEdit }) => {
  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 50) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden">
        <div className="relative mb-4">
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          <div className={`absolute top-2 right-2 px-3 py-1 rounded-full bg-black/50 ${getHealthColor(plant.healthScore)}`}>
            <p className="text-sm font-bold">
              Health: {plant.healthScore}%
            </p>
          </div>
        </div>

        <h3 className="heading-sm mb-1">{plant.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {plant.scientificName}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Droplet className="w-4 h-4 text-blue-500" />
            <span>{plant.wateringSchedule}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Sun className="w-4 h-4 text-yellow-500" />
            <span>{plant.sunlightNeeds}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {onEdit && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onEdit(plant)}
              className="flex-1 px-4 py-2 bg-eco-green/10 text-eco-green rounded-lg hover:bg-eco-green/20 transition-colors flex items-center justify-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </motion.button>
          )}
          {onDelete && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDelete(plant.id)}
              className="flex-1 px-4 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </motion.button>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export default PlantCard
