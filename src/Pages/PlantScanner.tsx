import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { plantService } from '@/Services/plantService'
import { plantIdentificationService } from '@/Services/plantIdentificationService'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import LoadingSpinner from '@/Components/LoadingSpinner'
import { Camera, Upload, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const PlantScanner: React.FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isCameraOpen, setIsCameraOpen] = useState(false)

  const handleImageProcessing = async (file: File) => {
    if (!user) return

    setLoading(true)
    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const base64 = e.target?.result as string
        setPreview(base64)

        try {
          // Identify the plant
          const identification = await plantIdentificationService.identifyPlant(base64)

          // Upload image to Firebase
          const imageUrl = await plantService.uploadPlantImage(file, user.uid)

          // Save plant to Firestore
          const plantId = await plantService.addPlant(user.uid, {
            name: identification.plantName,
            scientificName: identification.scientificName,
            imageUrl,
            healthScore: identification.healthScore,
            wateringSchedule: identification.wateringNeeds,
            sunlightNeeds: identification.sunlightRequirements,
            soilType: identification.soilType,
            diseaseStatus: identification.possibleDisease || 'Healthy',
            lastWatered: new Date(),
            notes: '',
            climateCompatibility: identification.climateCompatibility,
          })

          toast.success('Plant identified and saved!')
          navigate(`/scan-results/${plantId}`)
        } catch (error) {
          console.error('Identification error:', error)
          toast.error('Failed to identify plant')
        }
      }
      reader.readAsDataURL(file)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageProcessing(file)
    }
  }

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraOpen(true)
      }
    } catch {
      toast.error('Failed to access camera')
    }
  }

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0)
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' })
            handleImageProcessing(file)
            setIsCameraOpen(false)
          }
        })
      }
    }
  }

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
        <h1 className="heading-md">{t('scanner.title', 'Plant Scanner')}</h1>
      </motion.header>

      <div className="max-w-2xl mx-auto">
        {loading ? (
          <motion.div variants={itemVariants}>
            <Card>
              <LoadingSpinner message="Analyzing plant..." />
            </Card>
          </motion.div>
        ) : isCameraOpen ? (
          <motion.div variants={itemVariants}>
            <Card>
              <div className="space-y-4">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-lg"
                />
                <div className="flex gap-4">
                  <Button
                    onClick={capturePhoto}
                    className="flex-1"
                  >
                    <Camera className="w-4 h-4" />
                    Capture
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsCameraOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <Card>
              <div className="space-y-4">
                <h2 className="heading-sm">{t('scanner.chooseMethod', 'How would you like to scan?')}</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={openCamera}
                    className="p-6 rounded-lg bg-gradient-eco text-white hover:shadow-glow transition-all"
                  >
                    <Camera className="w-8 h-8 mb-2 mx-auto" />
                    <p className="font-semibold">{t('scanner.useCamera', 'Use Camera')}</p>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="p-6 rounded-lg border-2 border-eco-green text-eco-green hover:bg-eco-green/10 transition-all"
                  >
                    <Upload className="w-8 h-8 mb-2 mx-auto" />
                    <p className="font-semibold">{t('scanner.uploadImage', 'Upload Image')}</p>
                  </motion.button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </Card>

            {preview && (
              <motion.div variants={itemVariants}>
                <Card>
                  <img src={preview} alt="Preview" className="w-full rounded-lg" />
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default PlantScanner
