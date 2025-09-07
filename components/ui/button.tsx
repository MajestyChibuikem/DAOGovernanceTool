import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'ghost' | 'glass'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: React.ReactNode
  children: React.ReactNode
}

const variants = {
  default: 'bg-neutral-900 text-white hover:bg-neutral-800 border-neutral-700',
  primary: 'bg-primary-600 text-white hover:bg-primary-700 border-primary-500 shadow-glow',
  secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 border-secondary-500',
  ghost: 'bg-transparent text-neutral-300 hover:bg-neutral-800/50 border-transparent',
  glass: 'bg-glass-white/10 text-white hover:bg-glass-white/20 border-white/20 backdrop-blur-xl',
}

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-6 text-base',
  lg: 'h-14 px-8 text-lg',
}

export function Button({
  variant = 'default',
  size = 'md',
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl border font-medium',
        'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </motion.button>
  )
}
