'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { StatsCard } from '@/components/dashboard/stats-card'
import { ProposalCard } from '@/components/proposals/proposal-card'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  TrendingUp, 
  Users, 
  Vote, 
  FileText, 
  Plus,
  Search,
  Filter,
  BarChart3,
  Activity
} from 'lucide-react'
import { Proposal, ProposalState, DAOStats } from '@/types'
import { formatTokenAmount } from '@/lib/utils'
import toast from 'react-hot-toast'

// Mock data for demonstration
const mockStats: DAOStats = {
  totalProposals: 24,
  activeProposals: 3,
  totalVotes: 1250000,
  totalMembers: 156,
  quorumThreshold: '100000',
  proposalThreshold: '10000'
}

const mockProposals: Proposal[] = [
  {
    id: '1',
    proposer: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
    description: 'Implement new governance token distribution mechanism to improve community participation and reduce whale dominance',
    ipfsHash: 'QmHash1',
    forVotes: '450000',
    againstVotes: '120000',
    startTime: Date.now() / 1000 - 86400 * 2, // 2 days ago
    endTime: Date.now() / 1000 + 86400 * 5, // 5 days from now
    executed: false,
    state: ProposalState.Active
  },
  {
    id: '2',
    proposer: '0x8ba1f109551bD432803012645Hac136c772c3c3',
    description: 'Allocate 500,000 tokens for ecosystem development fund to support new projects and partnerships',
    ipfsHash: 'QmHash2',
    forVotes: '320000',
    againstVotes: '80000',
    startTime: Date.now() / 1000 - 86400 * 7,
    endTime: Date.now() / 1000 - 86400 * 2,
    executed: false,
    state: ProposalState.Succeeded
  },
  {
    id: '3',
    proposer: '0x1234567890123456789012345678901234567890',
    description: 'Update smart contract parameters to increase voting period from 7 days to 14 days',
    ipfsHash: 'QmHash3',
    forVotes: '180000',
    againstVotes: '220000',
    startTime: Date.now() / 1000 - 86400 * 10,
    endTime: Date.now() / 1000 - 86400 * 3,
    executed: false,
    state: ProposalState.Defeated
  }
]

export default function Dashboard() {
  const router = useRouter()
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>()
  const [userVotingPower, setUserVotingPower] = useState('25000')
  const [proposals, setProposals] = useState<Proposal[]>(mockProposals)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterState, setFilterState] = useState<ProposalState | 'all'>('all')

  const handleConnect = () => {
    // Simulate wallet connection
    setIsConnected(true)
    setAddress('0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6')
    toast.success('Wallet connected successfully!')
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAddress(undefined)
    toast.success('Wallet disconnected')
  }

  const handleVote = (proposalId: string, support: boolean) => {
    // Simulate voting
    toast.success(`Vote ${support ? 'for' : 'against'} proposal #${proposalId} submitted!`)
    
    // Update proposal votes
    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        return {
          ...proposal,
          forVotes: support 
            ? (parseFloat(proposal.forVotes) + parseFloat(userVotingPower)).toString()
            : proposal.forVotes,
          againstVotes: !support 
            ? (parseFloat(proposal.againstVotes) + parseFloat(userVotingPower)).toString()
            : proposal.againstVotes
        }
      }
      return proposal
    }))
  }

  const filteredProposals = proposals.filter(proposal => {
    const matchesSearch = proposal.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterState === 'all' || proposal.state === filterState
    return matchesSearch && matchesFilter
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl animate-float animation-delay-200" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float animation-delay-400" />
      </div>

      <Header
        isConnected={isConnected}
        address={address}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />

      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              DAO <span className="text-gradient">Governance</span>
            </h1>
            <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
              Participate in decentralized decision-making with our premium governance platform
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Proposals"
              value={mockStats.totalProposals}
              change="+12%"
              changeType="positive"
              icon={<FileText className="w-6 h-6" />}
              variant="primary"
            />
            <StatsCard
              title="Active Proposals"
              value={mockStats.activeProposals}
              icon={<Activity className="w-6 h-6" />}
              variant="secondary"
            />
            <StatsCard
              title="Total Votes"
              value={formatTokenAmount(mockStats.totalVotes.toString())}
              change="+8%"
              changeType="positive"
              icon={<Vote className="w-6 h-6" />}
            />
            <StatsCard
              title="Members"
              value={mockStats.totalMembers}
              change="+5"
              changeType="positive"
              icon={<Users className="w-6 h-6" />}
            />
          </motion.div>

          {/* Proposals Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-white">Proposals</h2>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <Input
                    placeholder="Search proposals..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <select
                  value={filterState}
                  onChange={(e) => setFilterState(e.target.value as ProposalState | 'all')}
                  className="px-4 py-3 rounded-xl border bg-glass-white/5 text-white backdrop-blur-xl focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="all">All States</option>
                  <option value={ProposalState.Pending}>Pending</option>
                  <option value={ProposalState.Active}>Active</option>
                  <option value={ProposalState.Succeeded}>Succeeded</option>
                  <option value={ProposalState.Defeated}>Defeated</option>
                  <option value={ProposalState.Executed}>Executed</option>
                </select>
                <Button
                  variant="primary"
                  size="md"
                  icon={<Plus className="w-4 h-4" />}
                  onClick={() => router.push('/create-proposal')}
                >
                  New Proposal
                </Button>
              </div>
            </div>

            {/* Proposals Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProposals.map((proposal, index) => (
                <ProposalCard
                  key={proposal.id}
                  proposal={proposal}
                  userVotingPower={userVotingPower}
                  hasVoted={false} // This would be determined by checking user's voting history
                  onVote={handleVote}
                />
              ))}
            </div>

            {filteredProposals.length === 0 && (
              <GlassCard className="text-center py-12">
                <BarChart3 className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No proposals found</h3>
                <p className="text-neutral-400">Try adjusting your search or filter criteria</p>
              </GlassCard>
            )}
          </motion.div>

          {/* Analytics Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GlassCard padding="lg">
                <h3 className="text-lg font-semibold text-white mb-4">Voting Participation</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-300">Average Participation</span>
                    <span className="text-white font-semibold">68%</span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full" style={{ width: '68%' }} />
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard padding="lg">
                <h3 className="text-lg font-semibold text-white mb-4">Proposal Success Rate</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-300">Success Rate</span>
                    <span className="text-white font-semibold">75%</span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
