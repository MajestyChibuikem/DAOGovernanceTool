'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  ArrowLeft, 
  FileText, 
  Upload, 
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function CreateProposal() {
  const router = useRouter()
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ipfsHash: '',
    category: 'governance'
  })

  const handleConnect = () => {
    setIsConnected(true)
    setAddress('0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6')
    toast.success('Wallet connected successfully!')
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAddress(undefined)
    toast.success('Wallet disconnected')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate proposal creation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('Proposal created successfully!')
    router.push('/')
    setLoading(false)
  }

  const handleFileUpload = () => {
    // Simulate IPFS upload
    toast.success('Document uploaded to IPFS!')
    setFormData(prev => ({ ...prev, ipfsHash: 'QmHash' + Date.now() }))
  }

  const categories = [
    { value: 'governance', label: 'Governance', icon: '🏛️' },
    { value: 'treasury', label: 'Treasury', icon: '💰' },
    { value: 'technical', label: 'Technical', icon: '⚙️' },
    { value: 'community', label: 'Community', icon: '👥' },
    { value: 'partnership', label: 'Partnership', icon: '🤝' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl animate-float animation-delay-200" />
      </div>

      <Header
        isConnected={isConnected}
        address={address}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />

      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Header */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Create New Proposal</h1>
              <p className="text-neutral-400">Submit a new governance proposal to the DAO</p>
            </div>
          </div>

          {/* Requirements Card */}
          <GlassCard variant="primary" padding="lg">
            <div className="flex items-start space-x-4">
              <div className="p-2 rounded-lg bg-primary-500/20">
                <AlertCircle className="w-6 h-6 text-primary-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">Proposal Requirements</h3>
                <ul className="space-y-1 text-sm text-neutral-300">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Minimum 10,000 governance tokens required</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Proposal must be clear and actionable</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Supporting documents should be uploaded to IPFS</span>
                  </li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Proposal Form */}
          <GlassCard padding="xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Title */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-neutral-300">
                  Proposal Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter a clear, concise title for your proposal"
                  required
                  className="text-lg"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-neutral-300">
                  Category *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, category: category.value }))}
                      className={`p-4 rounded-xl border transition-all duration-200 text-center ${
                        formData.category === category.value
                          ? 'bg-primary-500/20 border-primary-500 text-primary-400'
                          : 'bg-glass-white/5 border-white/20 text-neutral-300 hover:bg-glass-white/10'
                      }`}
                    >
                      <div className="text-2xl mb-2">{category.icon}</div>
                      <div className="text-sm font-medium">{category.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-neutral-300">
                  Proposal Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Provide a detailed description of your proposal, including the problem it solves, proposed solution, and expected outcomes..."
                  required
                  rows={8}
                  className="w-full rounded-xl border bg-glass-white/5 px-4 py-3 text-white placeholder-neutral-400 backdrop-blur-xl transition-all duration-200 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
                />
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-neutral-300">
                  Supporting Documents (Optional)
                </label>
                <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-primary-500/50 transition-colors duration-200">
                  <Upload className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                  <p className="text-neutral-300 mb-2">Upload supporting documents to IPFS</p>
                  <p className="text-sm text-neutral-400 mb-4">PDF, DOC, or images up to 10MB</p>
                  <Button
                    type="button"
                    variant="glass"
                    onClick={handleFileUpload}
                    icon={<Upload className="w-4 h-4" />}
                  >
                    Choose Files
                  </Button>
                  {formData.ipfsHash && (
                    <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-sm text-green-400">✓ Document uploaded successfully</p>
                      <p className="text-xs text-green-400/70 mt-1">IPFS Hash: {formData.ipfsHash}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Preview */}
              {formData.title && formData.description && (
                <GlassCard variant="secondary" padding="lg">
                  <h3 className="text-lg font-semibold text-white mb-4">Proposal Preview</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-white">{formData.title}</h4>
                      <p className="text-sm text-neutral-400 capitalize">{formData.category}</p>
                    </div>
                    <p className="text-neutral-300 text-sm line-clamp-3">
                      {formData.description}
                    </p>
                    {formData.ipfsHash && (
                      <div className="flex items-center space-x-2 text-sm text-neutral-400">
                        <FileText className="w-4 h-4" />
                        <span>Supporting documents attached</span>
                      </div>
                    )}
                  </div>
                </GlassCard>
              )}

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => router.back()}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  disabled={!formData.title || !formData.description}
                  icon={<FileText className="w-4 h-4" />}
                >
                  Create Proposal
                </Button>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  )
}
