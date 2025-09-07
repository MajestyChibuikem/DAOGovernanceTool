export interface Proposal {
  id: string
  proposer: string
  description: string
  ipfsHash: string
  forVotes: string
  againstVotes: string
  startTime: number
  endTime: number
  executed: boolean
  state: ProposalState
  votes?: Vote[]
}

export interface Vote {
  id: string
  proposal: Proposal
  voter: string
  support: boolean
  weight: string
  timestamp: number
}

export enum ProposalState {
  Pending = 'Pending',
  Active = 'Active',
  Succeeded = 'Succeeded',
  Defeated = 'Defeated',
  Executed = 'Executed',
  Cancelled = 'Cancelled'
}

export interface User {
  address: string
  balance: string
  votingPower: string
  hasVoted: boolean
}

export interface DAOStats {
  totalProposals: number
  activeProposals: number
  totalVotes: number
  totalMembers: number
  quorumThreshold: string
  proposalThreshold: string
}

export interface CreateProposalData {
  description: string
  ipfsHash: string
}

export interface VoteData {
  proposalId: string
  support: boolean
}
