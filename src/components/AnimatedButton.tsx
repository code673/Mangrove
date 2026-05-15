import { motion } from 'framer-motion'
import React from 'react'

interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const AnimatedButton = React.forwardRef<
  HTMLButtonElement,
  AnimatedButtonProps
>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseStyles = 'font-semibold rounded-lg transition-all duration-300'

    const variantStyles = {
      primary: 'bg-mangrove-teal text-white hover:bg-mangrove-green',
      secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
      outline:
        'border-2 border-mangrove-teal text-mangrove-teal hover:bg-mangrove-teal hover:text-white',
    }

    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ⏳
          </motion.span>
        ) : (
          children
        )}
      </motion.button>
    )
  }
)

AnimatedButton.displayName = 'AnimatedButton'