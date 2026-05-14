import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { authService } from '@/Services/authService'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import { Mail, Lock, Leaf } from 'lucide-react'
import toast from 'react-hot-toast'

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { setUser } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const user = await authService.login(email, password)
      setUser({
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
      })
      toast.success('Login successful!')
      navigate('/dashboard')
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Login failed'))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)

    try {
      const user = await authService.googleLogin()
      setUser({
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
      })
      toast.success('Google login successful!')
      navigate('/dashboard')
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Google login failed'))
    } finally {
      setLoading(false)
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
    },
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
              Welcome back to your AI plant care assistant
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <motion.div variants={itemVariants} className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-eco-green placeholder-gray-500 text-gray-900 dark:text-white"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                {t('login.signIn')}
              </Button>
            </motion.div>
          </form>

          <motion.div variants={itemVariants} className="mb-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white/10 text-gray-600 dark:text-gray-400">
                  Or continue with
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              🔵 Google
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center mt-6">
            <p className="text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-eco-green hover:text-eco-emerald font-semibold"
              >
                Sign up
              </button>
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

export default Login
