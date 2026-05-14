import React from 'react'
import { motion } from 'framer-motion'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

const Profile: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()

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
        <h1 className="heading-md">Profile</h1>
      </header>

      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center py-8">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-eco flex items-center justify-center">
              <span className="text-4xl text-white">👤</span>
            </div>
            <h2 className="heading-sm mb-2">{user?.displayName || 'User'}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{user?.email}</p>
            <Button onClick={() => navigate('/language')}>
              Language Settings
            </Button>
          </div>
        </Card>
      </div>
    </motion.div>
  )
}

export default Profile