import React from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/glass-card'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary'
  className?: string
}

export function StatsCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  variant = 'default',
  className
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-neutral-400'
  }

  const iconColors = {
    default: 'text-neutral-400',
    primary: 'text-primary-400',
    secondary: 'text-secondary-400'
  }

  return (
    <GlassCard
      className={cn('relative overflow-hidden', className)}
      variant={variant}
      padding="lg"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-start justify-between"
      >
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-3xl font-bold text-white">
            {value}
          </p>
          {change && (
            <div className="flex items-center space-x-1">
              <span className={cn('text-sm font-medium', changeColors[changeType])}>
                {change}
              </span>
              {changeType === 'positive' && (
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {changeType === 'negative' && (
                <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          )}
        </div>
        
        {icon && (
          <div className={cn('p-3 rounded-xl bg-glass-white/10', iconColors[variant])}>
            {icon}
          </div>
        )}
      </motion.div>

      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
    </GlassCard>
  )
}
