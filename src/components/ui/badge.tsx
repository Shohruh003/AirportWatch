// ✨ Glassmorphism badge with status-aware glow
import { cn } from '../../lib/utils'

interface BadgeProps {
  variant?: 'normal' | 'elevated' | 'critical' | 'resting' | 'default' | 'outline'
  className?: string
  children: React.ReactNode
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  const variants = {
    normal: 'badge-normal',
    elevated: 'badge-elevated',
    critical: 'badge-critical',
    resting: 'badge-resting',
    default: 'bg-slate-700/50 text-slate-300 border border-slate-600/50',
    outline: 'border border-slate-600 text-slate-400 bg-transparent',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
