'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { 
  ArrowLeft, 
  Vote, 
  Clock, 
  User, 
  FileText, 
  CheckCircle, 
  XCircle,
  Calendar,
  Hash,
  ExternalLink
} from 'lucide-react'
import { formatAddress, formatTokenAmount, getProposalStateColor, getProposalStateBgColor } from '@/lib/utils'
import { Proposal, ProposalState } from '@/types'
import { formatDistanceToNow, format } from 'date-fns'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

const mockProposal: Proposal = {
  id: '1',
  proposer: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
  description: 'Implement new governance token distribution mechanism to improve community participation and reduce whale dominance.',
  ipfsHash: 'QmHash1',
  forVotes: '450000',
  againstVotes: '120000',
  startTime: Date.now() / 1000 - 86400 * 2,
  endTime: Date.now() / 1000 + 86400 * 5,
  executed: false,
  state: ProposalState.Active
}

export default function ProposalDetail() {
  const params = useParams()
  const router = useRouter()
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>()
  const [userVotingPower, setUserVotingPower] = useState('25000')
  const [hasVoted, setHasVoted] = useState(false)
  const [proposal, setProposal] = useState<Proposal>(mockProposal)
  const [loading, setLoading] = useState(false)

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

  const handleVote = async (support: boolean) => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success(`Vote ${support ? 'for' : 'against'} proposal submitted!`)
    setHasVoted(true)
    
    setProposal(prev => ({
      ...prev,
      forVotes: support 
        ? (parseFloat(prev.forVotes) + parseFloat(userVotingPower)).toString()
        : prev.forVotes,
      againstVotes: !support 
        ? (parseFloat(prev.againstVotes) + parseFloat(userVotingPower)).toString()
        : prev.againstVotes
    }))
    
    setLoading(false)
  }

  const totalVotes = parseFloat(proposal.forVotes) + parseFloat(proposal.againstVotes)
  const forPercentage = totalVotes > 0 ? (parseFloat(proposal.forVotes) / totalVotes) * 100 : 0
  const againstPercentage = totalVotes > 0 ? (parseFloat(proposal.againstVotes) / totalVotes) * 100 : 0
  const isActive = proposal.state === ProposalState.Active
  const canVote = isActive && !hasVoted && parseFloat(userVotingPower) > 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black">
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
          className="max-w-6xl mx-auto space-y-8"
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
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-neutral-400">#{proposal.id}</span>
                <span className={cn(
                  'px-3 py-1 text-sm font-medium rounded-full',
                  getProposalStateBgColor(proposal.state),
                  getProposalStateColor(proposal.state)
                )}>
                  {proposal.state}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-white mt-2">Governance Token Distribution Mechanism</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Proposal Details */}
              <GlassCard padding="lg">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2 text-neutral-300">
                      <User className="w-4 h-4" />
                      <span>Proposed by {formatAddress(proposal.proposer)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-neutral-300">
                      <Calendar className="w-4 h-4" />
                      <span>Created {formatDistanceToNow(proposal.startTime * 1000, { addSuffix: true })}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-neutral-300">
                      <Hash className="w-4 h-4" />
                      <span>IPFS: {proposal.ipfsHash}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Description</h3>
                    <p className="text-neutral-300 leading-relaxed">
                      {proposal.description}
                    </p>
                  </div>

                  {proposal.ipfsHash && (
                    <div className="pt-4 border-t border-white/10">
                      <Button
                        variant="glass"
                        size="sm"
                        icon={<ExternalLink className="w-4 h-4" />}
                        onClick={() => window.open(`https://ipfs.io/ipfs/${proposal.ipfsHash}`, '_blank')}
                      >
                        View Supporting Documents
                      </Button>
                    </div>
                  )}
                </div>
              </GlassCard>

              {/* Voting Results */}
              <GlassCard padding="lg">
                <h3 className="text-lg font-semibold text-white mb-6">Voting Results</h3>
                
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-neutral-300">For</span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">{formatTokenAmount(proposal.forVotes)}</div>
                        <div className="text-sm text-neutral-400">{forPercentage.toFixed(1)}%</div>
                      </div>
                    </div>
                    <div className="relative h-3 bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-1000" 
                        style={{ width: `${forPercentage}%` }} 
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <XCircle className="w-4 h-4 text-red-400" />
                        <span className="text-neutral-300">Against</span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">{formatTokenAmount(proposal.againstVotes)}</div>
                        <div className="text-sm text-neutral-400">{againstPercentage.toFixed(1)}%</div>
                      </div>
                    </div>
                    <div className="relative h-3 bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-400 rounded-full transition-all duration-1000" 
                        style={{ width: `${againstPercentage}%` }} 
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-neutral-400">Total Votes</span>
                      <span className="text-white font-semibold">{formatTokenAmount(totalVotes.toString())}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Voting Card */}
              <GlassCard variant="primary" padding="lg">
                <h3 className="text-lg font-semibold text-white mb-4">Cast Your Vote</h3>
                
                {!isConnected ? (
                  <div className="text-center space-y-4">
                    <p className="text-neutral-300 text-sm">Connect your wallet to vote</p>
                    <Button
                      variant="primary"
                      onClick={handleConnect}
                      className="w-full"
                    >
                      Connect Wallet
                    </Button>
                  </div>
                ) : canVote ? (
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-glass-white/10 rounded-xl">
                      <div className="text-2xl font-bold text-white">{formatTokenAmount(userVotingPower)}</div>
                      <div className="text-sm text-neutral-400">Your Voting Power</div>
                    </div>
                    
                    <div className="space-y-3">
                      <Button
                        variant="primary"
                        size="lg"
                        loading={loading}
                        onClick={() => handleVote(true)}
                        icon={<CheckCircle className="w-4 h-4" />}
                        className="w-full"
                      >
                        Vote For
                      </Button>
                      <Button
                        variant="secondary"
                        size="lg"
                        loading={loading}
                        onClick={() => handleVote(false)}
                        icon={<XCircle className="w-4 h-4" />}
                        className="w-full"
                      >
                        Vote Against
                      </Button>
                    </div>
                  </div>
                ) : hasVoted ? (
                  <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                    <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-green-400 font-medium">Vote Submitted</p>
                    <p className="text-sm text-green-400/70 mt-1">Thank you for participating!</p>
                  </div>
                ) : (
                  <div className="text-center p-4 bg-neutral-500/10 border border-neutral-500/20 rounded-xl">
                    <Clock className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
                    <p className="text-neutral-400 font-medium">Voting Closed</p>
                    <p className="text-sm text-neutral-400/70 mt-1">This proposal is no longer active</p>
                  </div>
                )}
              </GlassCard>

              {/* Timeline */}
              <GlassCard padding="lg">
                <h3 className="text-lg font-semibold text-white mb-4">Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="text-sm font-medium text-white">Proposal Created</div>
                      <div className="text-xs text-neutral-400">{format(proposal.startTime * 1000, 'MMM dd, yyyy')}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <div className="text-sm font-medium text-white">Voting Started</div>
                      <div className="text-xs text-neutral-400">{format(proposal.startTime * 1000, 'MMM dd, yyyy')}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <div>
                      <div className="text-sm font-medium text-white">Voting Ends</div>
                      <div className="text-xs text-neutral-400">{format(proposal.endTime * 1000, 'MMM dd, yyyy')}</div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
