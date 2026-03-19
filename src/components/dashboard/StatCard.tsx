// ✨ Hero stat card with count-up animation + gradient
import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'
import { cn } from '../../lib/utils'
import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  prefix?: string
  icon: ReactNode
  gradientClass: string   // e.g. "stat-card-gradient-1"
  iconBgClass: string     // e.g. "bg-indigo-500/20"
  iconColorClass: string  // e.g. "text-indigo-400"
  trend?: { value: number; label: string; up: boolean }
  index: number           // For stagger animation
  isPercent?: boolean
}

export function StatCard({
  label,
  value,
  suffix = '',
  prefix = '',
  icon,
  gradientClass,
  iconBgClass,
  iconColorClass,
  trend,
  index,
  isPercent = false,
}: StatCardProps) {
  const count = useCountUp(isPercent ? Math.floor(value * 10) : value, 1400 + index * 200)
  const displayValue = isPercent ? (count / 10).toFixed(1) : count

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
      className={cn(
        'rounded-xl p-5 relative overflow-hidden',
        gradientClass
      )}
    >
      {/* ✨ Background glow orb */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 blur-2xl bg-current" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
          <p className="text-3xl font-black text-slate-100 leading-none">
            {prefix}{displayValue}{suffix}
          </p>
          {trend && (
            <div className={cn(
              'flex items-center gap-1 mt-2 text-xs font-medium',
              trend.up ? 'text-emerald-400' : 'text-red-400'
            )}>
              <span>{trend.up ? '↑' : '↓'}</span>
              <span>{trend.value}% {trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', iconBgClass)}>
          <span className={iconColorClass}>{icon}</span>
        </div>
      </div>
    </motion.div>
  )
}
