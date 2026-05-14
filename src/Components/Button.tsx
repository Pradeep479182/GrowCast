import React from 'react'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: React.ReactNode
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-gradient-eco text-white hover:shadow-glow disabled:opacity-50',
    secondary: 'bg-eco-green/10 text-eco-green hover:bg-eco-green/20 dark:bg-eco-green/5 dark:text-eco-leaf',
    outline: 'border-2 border-eco-green text-eco-green hover:bg-eco-green/10',
    danger: 'bg-red-500 text-white hover:bg-red-600 disabled:opacity-50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <div className="spinner"></div>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </motion.button>
  )
}

export default Button
