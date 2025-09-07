import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/glass-card'
import { Wallet, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  isConnected: boolean
  address?: string
  onConnect: () => void
  onDisconnect: () => void
}

export function Header({ isConnected, address, onConnect, onDisconnect }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  return (
    <motion.header
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-black/20 border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DAO</span>
            </div>
            <span className="text-xl font-bold text-white">Governance</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-neutral-300 hover:text-white transition-colors">
              Dashboard
            </a>
            <a href="/analytics" className="text-neutral-300 hover:text-white transition-colors">
              Analytics
            </a>
          </nav>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <GlassCard className="px-4 py-2" padding="sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-white">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onDisconnect}
                    className="text-neutral-400 hover:text-white"
                  >
                    Disconnect
                  </Button>
                </div>
              </GlassCard>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={onConnect}
                icon={<Wallet className="w-4 h-4" />}
              >
                Connect Wallet
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg bg-glass-white/10 backdrop-blur-xl border border-white/20"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t border-white/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col space-y-4">
              <a href="/" className="text-neutral-300 hover:text-white transition-colors">
                Dashboard
              </a>
              <a href="/analytics" className="text-neutral-300 hover:text-white transition-colors">
                Analytics
              </a>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
