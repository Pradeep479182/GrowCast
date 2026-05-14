import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { authService } from '@/Services/authService'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import { Mail, Lock, User, Leaf } from 'lucide-react'
import toast from 'react-hot-toast'

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

const Register: React.FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { setUser } = useAuthStore()
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const user = await authService.register(
        formData.email,
        formData.password,
        formData.displayName
      )
      setUser({
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
      })
      toast.success('Account created successfully!')
      navigate('/dashboard')
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Registration failed'))
    } finally {
      setLoading(false)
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
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-gradient-eco flex items-center justify-center p-4"
    >
      <motion.div variants={itemVariants} className="w-full max-w-md">
        <Card>
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block"
            >
              <Leaf className="w-12 h-12 text-eco-green mb-4" />
            </motion.div>
            <h1 className="heading-md text-gradient mb-2">GrowCast</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create your account to start growing
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <motion.div variants={itemVariants} className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="displayName"
                placeholder="Full Name"
                value={formData.displayName}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-eco-green placeholder-gray-500 text-gray-900 dark:text-white"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-eco-green placeholder-gray-500 text-gray-900 dark:text-white"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-eco-green placeholder-gray-500 text-gray-900 dark:text-white"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-eco-green placeholder-gray-500 text-gray-900 dark:text-white"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                className="w-full"
                isLoading={loading}
                disabled={loading}
              >
                {t('login.signUp')}
              </Button>
            </motion.div>
          </form>

          <motion.div variants={itemVariants} className="text-center mt-6">
            <p className="text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-eco-green hover:text-eco-emerald font-semibold"
              >
                Sign in
              </button>
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

export default Register
