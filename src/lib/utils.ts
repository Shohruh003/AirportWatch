import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// ✨ Combines Tailwind classes intelligently (handles conflicts)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ✨ Format numbers nicely (1234 → "1,234")
export function formatNumber(n: number): string {
  return n.toLocaleString('en-US')
}

// ✨ Format time ago for last sync
export function formatTimeAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}
