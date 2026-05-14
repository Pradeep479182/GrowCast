import React from 'react'
import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'

const SplashScreen: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5,
      },
    },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full h-screen bg-gradient-to-br from-eco-light to-white dark:from-eco-dark dark:to-gray-900 flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="mb-8 rounded-full border-4 border-eco-green/20 bg-eco-green/10 p-8"
      >
        <Leaf className="h-20 w-20 text-eco-green" />
      </motion.div>

      <motion.div
        variants={textVariants}
        className="text-center"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-5xl font-bold text-gradient mb-4"
        >
          GrowCast
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl text-gray-600 dark:text-gray-400"
        >
          AI-Powered Plant Care Assistant
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="mt-12"
      >
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ delay: i * 0.2, duration: 1, repeat: Infinity }}
              className="w-2 h-2 bg-gradient-eco rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SplashScreen
