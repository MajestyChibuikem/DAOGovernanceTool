import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'primary' | 'secondary'
}

const paddingVariants = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
}

const variantStyles = {
  default: 'bg-glass-white/10 border-white/20',
  primary: 'bg-glass-primary/10 border-primary/20',
  secondary: 'bg-glass-secondary/10 border-secondary/20',
}

export function GlassCard({ 
  children, 
  className, 
  hover = true, 
  padding = 'md',
  variant = 'default' 
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-2xl border backdrop-blur-xl',
        'shadow-glass-sm transition-all duration-300',
        paddingVariants[padding],
        variantStyles[variant],
        hover && 'hover:shadow-glass hover:scale-[1.02] hover:border-white/30',
        className
      )}
      whileHover={hover ? { scale: 1.02 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}
