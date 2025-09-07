Project 4: DAO Governance Tool
Overview
A decentralized governance platform for DAOs with proposal creation, voting, and execution mechanisms.
Technical Stack

Smart Contracts: Solidity
Frontend: React/Next.js
Backend: The Graph Protocol (indexing)
Database: IPFS for proposal data

Smart Contract Architecture
DAOGovernance.sol
solidity// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract DAOGovernance is ReentrancyGuard, AccessControl {
    bytes32 public constant PROPOSER_ROLE = keccak256("PROPOSER_ROLE");
    
    IERC20 public governanceToken;
    uint256 public votingDelay = 1 days;
    uint256 public votingPeriod = 7 days;
    uint256 public proposalThreshold = 10000 * 10**18; // 10k tokens
    uint256 public quorumThreshold = 100000 * 10**18; // 100k tokens
    
    struct Proposal {
        uint256 id;
        address proposer;
        string description;
        string ipfsHash;
        uint256 forVotes;
        uint256 againstVotes;
        uint256 startTime;
        uint256 endTime;
        bool executed;
        ProposalState state;
    }
    
    enum ProposalState {
        Pending,
        Active,
        Succeeded,
        Defeated,
        Executed,
        Cancelled
    }
    
    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    mapping(uint256 => mapping(address => uint256)) public votes;
    
    uint256 public proposalCount;
    
    event ProposalCreated(uint256 indexed proposalId, address proposer, string description);
    event VoteCast(uint256 indexed proposalId, address voter, bool support, uint256 weight);
    event ProposalExecuted(uint256 indexed proposalId);
    
    constructor(address _governanceToken) {
        governanceToken = IERC20(_governanceToken);
        _setupRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }
    
    function propose(string memory description, string memory ipfsHash) 
        external returns (uint256) {
        require(
            governanceToken.balanceOf(msg.sender) >= proposalThreshold,
            "Insufficient tokens to propose"
        );
        
        proposalCount++;
        uint256 proposalId = proposalCount;
        
        proposals[proposalId] = Proposal({
            id: proposalId,
            proposer: msg.sender,
            description: description,
            ipfsHash: ipfsHash,
            forVotes: 0,
            againstVotes: 0,
            startTime: block.timestamp + votingDelay,
            endTime: block.timestamp + votingDelay + votingPeriod,
            executed: false,
            state: ProposalState.Pending
        });
        
        emit ProposalCreated(proposalId, msg.sender, description);
        return proposalId;
    }
    
    function vote(uint256 proposalId, bool support) external {
        Proposal storage proposal = proposals[proposalId];
        require(getProposalState(proposalId) == ProposalState.Active, "Voting not active");
        require(!hasVoted[proposalId][msg.sender], "Already voted");
        
        uint256 weight = governanceToken.balanceOf(msg.sender);
        require(weight > 0, "No voting power");
        
        hasVoted[proposalId][msg.sender] = true;
        votes[proposalId][msg.sender] = weight;
        
        if (support) {
            proposal.forVotes += weight;
        } else {
            proposal.againstVotes += weight;
        }
        
        emit VoteCast(proposalId, msg.sender, support, weight);
    }
    
    function getProposalState(uint256 proposalId) public view returns (ProposalState) {
        Proposal memory proposal = proposals[proposalId];
        
        if (proposal.executed) {
            return ProposalState.Executed;
        }
        
        if (block.timestamp < proposal.startTime) {
            return ProposalState.Pending;
        }
        
        if (block.timestamp <= proposal.endTime) {
            return ProposalState.Active;
        }
        
        if (proposal.forVotes > proposal.againstVotes && 
            proposal.forVotes >= quorumThreshold) {
            return ProposalState.Succeeded;
        } else {
            return ProposalState.Defeated;
        }
    }
}
Frontend Components

Proposal Creation: Rich text editor, IPFS upload
Proposal List: Filter by status, search
Voting Interface: Vote with token weight
Member Dashboard: Voting history, token balance
Analytics: Participation rates, voting patterns

The Graph Schema
graphqltype Proposal @entity {
  id: ID!
  proposer: Bytes!
  description: String!
  ipfsHash: String!
  forVotes: BigInt!
  againstVotes: BigInt!
  startTime: BigInt!
  endTime: BigInt!
  executed: Boolean!
  state: ProposalState!
  votes: [Vote!]! @derivedFrom(field: "proposal")
}

type Vote @entity {
  id: ID!
  proposal: Proposal!
  voter: Bytes!
  support: Boolean!
  weight: BigInt!
  timestamp: BigInt!
}

enum ProposalState {
  Pending
  Active
  Succeeded
  Defeated
  Executed
  Cancelled
}