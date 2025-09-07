'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/header'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  TrendingDown,
  Users,
  Vote,
  FileText,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target
} from 'lucide-react'
import { formatTokenAmount } from '@/lib/utils'

export default function Analytics() {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>()
  const [timeRange, setTimeRange] = useState('30d')

  const handleConnect = () => {
    setIsConnected(true)
    setAddress('0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6')
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAddress(undefined)
  }

  const mockData = {
    totalProposals: 24,
    activeProposals: 3,
    totalVotes: 1250000,
    totalMembers: 156,
    participationRate: 68,
    successRate: 75,
    averageVotingPower: 8500,
    topVoters: [
      { address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', votes: 15, power: '50000' },
      { address: '0x8ba1f109551bD432803012645Hac136c772c3c3', votes: 12, power: '45000' },
      { address: '0x1234567890123456789012345678901234567890', votes: 10, power: '38000' }
    ],
    proposalCategories: [
      { category: 'Governance', count: 8, percentage: 33 },
      { category: 'Treasury', count: 6, percentage: 25 },
      { category: 'Technical', count: 5, percentage: 21 },
      { category: 'Community', count: 3, percentage: 13 },
      { category: 'Partnership', count: 2, percentage: 8 }
    ]
  }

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
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-white">
              DAO <span className="text-gradient">Analytics</span>
            </h1>
            <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
              Comprehensive insights into governance participation and proposal performance
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex justify-center">
            <div className="flex bg-glass-white/10 rounded-xl p-1 backdrop-blur-xl border border-white/20">
              {['7d', '30d', '90d', '1y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    timeRange === range
                      ? 'bg-primary-500 text-white'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GlassCard variant="primary" padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                    Total Proposals
                  </p>
                  <p className="text-3xl font-bold text-white">{mockData.totalProposals}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">+12%</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-primary-500/20">
                  <FileText className="w-6 h-6 text-primary-400" />
                </div>
              </div>
            </GlassCard>

            <GlassCard variant="secondary" padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                    Participation Rate
                  </p>
                  <p className="text-3xl font-bold text-white">{mockData.participationRate}%</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">+5%</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-secondary-500/20">
                  <Users className="w-6 h-6 text-secondary-400" />
                </div>
              </div>
            </GlassCard>

            <GlassCard padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                    Success Rate
                  </p>
                  <p className="text-3xl font-bold text-white">{mockData.successRate}%</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">+8%</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-glass-white/10">
                  <Target className="w-6 h-6 text-neutral-400" />
                </div>
              </div>
            </GlassCard>

            <GlassCard padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                    Total Votes
                  </p>
                  <p className="text-3xl font-bold text-white">{formatTokenAmount(mockData.totalVotes.toString())}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">+15%</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-glass-white/10">
                  <Vote className="w-6 h-6 text-neutral-400" />
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Participation Chart */}
            <GlassCard padding="lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Participation Trend</h3>
                <Activity className="w-5 h-5 text-neutral-400" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-300">Average Participation</span>
                  <span className="text-white font-semibold">68%</span>
                </div>
                <div className="w-full bg-neutral-800 rounded-full h-3">
                  <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full" style={{ width: '68%' }} />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white">85%</div>
                    <div className="text-xs text-neutral-400">This Week</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">72%</div>
                    <div className="text-xs text-neutral-400">This Month</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">68%</div>
                    <div className="text-xs text-neutral-400">Overall</div>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Proposal Categories */}
            <GlassCard padding="lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Proposal Categories</h3>
                <PieChart className="w-5 h-5 text-neutral-400" />
              </div>
              <div className="space-y-4">
                {mockData.proposalCategories.map((category, index) => (
                  <div key={category.category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: [
                            '#3b82f6',
                            '#8b5cf6',
                            '#06b6d4',
                            '#10b981',
                            '#f59e0b'
                          ][index]
                        }}
                      />
                      <span className="text-neutral-300">{category.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">{category.count}</div>
                      <div className="text-xs text-neutral-400">{category.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Top Voters */}
          <GlassCard padding="lg">
            <h3 className="text-lg font-semibold text-white mb-6">Top Voters</h3>
            <div className="space-y-4">
              {mockData.topVoters.map((voter, index) => (
                <div key={voter.address} className="flex items-center justify-between p-4 bg-glass-white/5 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-white font-medium">{voter.address.slice(0, 6)}...{voter.address.slice(-4)}</div>
                      <div className="text-sm text-neutral-400">{voter.votes} proposals voted</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">{formatTokenAmount(voter.power)}</div>
                    <div className="text-xs text-neutral-400">voting power</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Recent Activity */}
          <GlassCard padding="lg">
            <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'Proposal #24 created', time: '2 hours ago', type: 'proposal' },
                { action: 'Vote cast on Proposal #23', time: '4 hours ago', type: 'vote' },
                { action: 'Proposal #22 executed', time: '1 day ago', type: 'execution' },
                { action: 'New member joined', time: '2 days ago', type: 'member' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-glass-white/5 rounded-lg">
                  <div className="p-2 rounded-lg bg-primary-500/20">
                    <Calendar className="w-4 h-4 text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{activity.action}</div>
                    <div className="text-sm text-neutral-400">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  )
}
