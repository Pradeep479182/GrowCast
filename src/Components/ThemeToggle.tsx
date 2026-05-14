import React from 'react'
import { useThemeStore } from '@/store/themeStore'
import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'

const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useThemeStore()

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2 rounded-full bg-eco-green/10 hover:bg-eco-green/20 transition-colors"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-eco-green" />
      )}
    </motion.button>
  )
}

export default ThemeToggle