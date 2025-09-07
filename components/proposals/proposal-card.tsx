import React from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Vote, Clock, User, CheckCircle, XCircle } from 'lucide-react'
import { formatAddress, formatTokenAmount, getProposalStateColor, getProposalStateBgColor } from '@/lib/utils'
import { Proposal, ProposalState } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface ProposalCardProps {
  proposal: Proposal
  userVotingPower: string
  hasVoted: boolean
  onVote: (proposalId: string, support: boolean) => void
  className?: string
}

export function ProposalCard({
  proposal,
  userVotingPower,
  hasVoted,
  onVote,
  className
}: ProposalCardProps) {
  const router = useRouter()
  const isActive = proposal.state === ProposalState.Active
  const canVote = isActive && !hasVoted && parseFloat(userVotingPower) > 0
  const totalVotes = parseFloat(proposal.forVotes) + parseFloat(proposal.againstVotes)
  const forPercentage = totalVotes > 0 ? (parseFloat(proposal.forVotes) / totalVotes) * 100 : 0
  const againstPercentage = totalVotes > 0 ? (parseFloat(proposal.againstVotes) / totalVotes) * 100 : 0

  return (
    <GlassCard className={className} padding="lg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-neutral-400">#{proposal.id}</span>
              <span className={cn(
                'px-2 py-1 text-xs font-medium rounded-full',
                getProposalStateBgColor(proposal.state),
                getProposalStateColor(proposal.state)
              )}>
                {proposal.state}
              </span>
            </div>
            <h3 
              className="text-lg font-semibold text-white line-clamp-2 cursor-pointer hover:text-primary-400 transition-colors"
              onClick={() => router.push(`/proposal/${proposal.id}`)}
            >
              {proposal.description}
            </h3>
          </div>
        </div>

        {/* Proposal Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2 text-neutral-300">
            <User className="w-4 h-4" />
            <span>Proposed by {formatAddress(proposal.proposer)}</span>
          </div>
          <div className="flex items-center space-x-2 text-neutral-300">
            <Clock className="w-4 h-4" />
            <span>
              {proposal.state === ProposalState.Active 
                ? `Ends ${formatDistanceToNow(proposal.endTime * 1000, { addSuffix: true })}`
                : `Ended ${formatDistanceToNow(proposal.endTime * 1000, { addSuffix: true })}`
              }
            </span>
          </div>
          <div className="flex items-center space-x-2 text-neutral-300">
            <Vote className="w-4 h-4" />
            <span>{formatTokenAmount(totalVotes.toString())} total votes</span>
          </div>
        </div>

        {/* Voting Results */}
        {totalVotes > 0 && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-300">Voting Results</span>
              <span className="text-white font-medium">
                {formatTokenAmount(proposal.forVotes)} / {formatTokenAmount(proposal.againstVotes)}
              </span>
            </div>
            <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-400 rounded-full" 
                   style={{ width: `${forPercentage}%` }} />
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-400 rounded-full ml-auto" 
                   style={{ width: `${againstPercentage}%`, right: 0 }} />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-green-400">For: {forPercentage.toFixed(1)}%</span>
              <span className="text-red-400">Against: {againstPercentage.toFixed(1)}%</span>
            </div>
          </div>
        )}

        {/* Voting Actions */}
        {canVote && (
          <div className="flex space-x-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => onVote(proposal.id, true)}
              icon={<CheckCircle className="w-4 h-4" />}
              className="flex-1"
            >
              Vote For
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => onVote(proposal.id, false)}
              icon={<XCircle className="w-4 h-4" />}
              className="flex-1"
            >
              Vote Against
            </Button>
          </div>
        )}

        {hasVoted && (
          <div className="text-center py-2 px-4 bg-glass-white/10 rounded-xl">
            <span className="text-sm text-neutral-300">You have already voted on this proposal</span>
          </div>
        )}

        {!isActive && !hasVoted && parseFloat(userVotingPower) === 0 && (
          <div className="text-center py-2 px-4 bg-glass-white/10 rounded-xl">
            <span className="text-sm text-neutral-300">No voting power available</span>
          </div>
        )}
      </motion.div>
    </GlassCard>
  )
}
