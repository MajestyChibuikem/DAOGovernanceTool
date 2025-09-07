import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAddress(address: string): string {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatNumber(num: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

export function formatTokenAmount(amount: string, decimals: number = 18): string {
  const num = parseFloat(amount) / Math.pow(10, decimals)
  return formatNumber(num)
}

export function getProposalStateColor(state: string): string {
  switch (state.toLowerCase()) {
    case 'pending':
      return 'text-yellow-500'
    case 'active':
      return 'text-blue-500'
    case 'succeeded':
      return 'text-green-500'
    case 'defeated':
      return 'text-red-500'
    case 'executed':
      return 'text-purple-500'
    case 'cancelled':
      return 'text-gray-500'
    default:
      return 'text-gray-500'
  }
}

export function getProposalStateBgColor(state: string): string {
  switch (state.toLowerCase()) {
    case 'pending':
      return 'bg-yellow-500/10'
    case 'active':
      return 'bg-blue-500/10'
    case 'succeeded':
      return 'bg-green-500/10'
    case 'defeated':
      return 'bg-red-500/10'
    case 'executed':
      return 'bg-purple-500/10'
    case 'cancelled':
      return 'bg-gray-500/10'
    default:
      return 'bg-gray-500/10'
  }
}
