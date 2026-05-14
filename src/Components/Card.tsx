import React from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  animated?: boolean
}

const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = true,
  animated = true,
}) => {
  const Component = animated ? motion.div : 'div'

  return (
    <Component
      whileHover={hover ? { y: -4, boxShadow: 'var(--glass-shadow)' } : undefined}
      className={clsx(
        'glass-panel p-6 rounded-2xl backdrop-blur-md',
        'bg-white/10 dark:bg-white/5',
        'border border-white/20 dark:border-white/10',
        'transition-all duration-300',
        className
      )}
    >
      {children}
    </Component>
  )
}

export default Card