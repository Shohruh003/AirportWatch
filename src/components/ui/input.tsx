// ✨ Glassmorphism input with icon support
import { cn } from '../../lib/utils'
import { type InputHTMLAttributes, type ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
  className?: string
}

export function Input({ icon, className, ...props }: InputProps) {
  return (
    <div className="relative flex items-center">
      {icon && (
        <span className="absolute left-3 text-slate-500 pointer-events-none">
          {icon}
        </span>
      )}
      <input
        className={cn(
          'w-full bg-white/5 border border-white/10 rounded-lg',
          'px-4 py-2 text-sm text-slate-200 placeholder:text-slate-500',
          'focus:outline-none focus:border-indigo-500/60 focus:bg-white/8',
          'transition-all duration-200',
          icon && 'pl-9',
          className
        )}
        {...props}
      />
    </div>
  )
}
