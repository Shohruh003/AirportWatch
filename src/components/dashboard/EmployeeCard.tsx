// ✨ Employee mini-card with live ECG animation — shown in dashboard grid view
import { motion } from 'framer-motion'
import { Heart, Battery, Droplets } from 'lucide-react'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { EcgCanvas } from './EcgCanvas'
import type { Employee } from '../../types'

interface EmployeeCardProps {
  employee: Employee
  index: number
  onClick: () => void
}

const STATUS_LABELS = {
  normal: 'Normal',
  elevated: 'Elevated',
  critical: 'Critical',
  resting: 'Resting',
}

export function EmployeeCard({ employee: emp, index, onClick }: EmployeeCardProps) {
  const isCritical = emp.status === 'critical'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      whileHover={{ scale: 1.025, transition: { duration: 0.15 } }}
      onClick={onClick}
      className="glass rounded-xl p-4 cursor-pointer hover:border-indigo-500/30 transition-all"
      style={{
        borderColor: isCritical ? 'rgba(239,68,68,0.3)' : undefined,
        boxShadow: isCritical ? '0 0 20px rgba(239,68,68,0.1)' : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <Avatar
            initials={emp.initials}
            colorClass={emp.avatarColor}
            size="sm"
            online={emp.watchOnline}
          />
          <div>
            <div className="text-sm font-semibold text-slate-200 leading-tight">{emp.name}</div>
            <div className="text-[11px] text-slate-500">{emp.department}</div>
          </div>
        </div>
        <Badge variant={emp.status as 'normal' | 'elevated' | 'critical' | 'resting'}>
          {STATUS_LABELS[emp.status]}
        </Badge>
      </div>

      {/* ✨ Live ECG animation */}
      <div
        className="rounded-lg overflow-hidden mb-3"
        style={{
          background: isCritical ? 'rgba(239,68,68,0.05)' : 'rgba(0,0,0,0.2)',
          padding: '6px 8px',
        }}
      >
        <EcgCanvas
          width={200}
          height={44}
          status={emp.status}
          bpm={emp.hr}
          active={emp.watchOnline}
        />
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1 text-rose-400">
          <Heart size={11} />
          <span className="font-bold text-slate-200">{emp.hr}</span>
          <span className="text-slate-600">bpm</span>
        </div>
        <div className="flex items-center gap-1 text-cyan-400">
          <Droplets size={11} />
          <span className="font-bold text-slate-200">{emp.spo2}</span>
          <span className="text-slate-600">%</span>
        </div>
        <div className={`flex items-center gap-1 ${emp.battery <= 20 ? 'text-red-400' : 'text-slate-400'}`}>
          <Battery size={11} />
          <span className="text-slate-300">{emp.battery}%</span>
        </div>
      </div>
    </motion.div>
  )
}
