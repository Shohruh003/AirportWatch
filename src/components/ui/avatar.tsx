// ✨ Initials-based avatar with colored background
import { cn } from '../../lib/utils'

interface AvatarProps {
  initials: string
  colorClass: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  online?: boolean
}

export function Avatar({ initials, colorClass, size = 'md', className, online }: AvatarProps) {
  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  }

  return (
    <div className="relative inline-flex">
      <div
        className={cn(
          'rounded-full flex items-center justify-center font-bold text-white',
          'ring-2 ring-black/20',
          sizes[size],
          colorClass,
          className
        )}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className={cn(
            'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-900',
            online ? 'bg-emerald-400' : 'bg-slate-600'
          )}
        />
      )}
    </div>
  )
}
