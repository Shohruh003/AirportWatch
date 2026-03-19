// ✨ Employee detail modal — real ECG + beautiful charts
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadialBarChart, RadialBar
} from 'recharts'
import { Dialog } from '../ui/dialog'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { EcgCanvas } from './EcgCanvas'
import {
  Heart, Droplets, Zap, Footprints, Flame, BatteryMedium,
  AlertTriangle, Activity, Moon, Clock, MessageSquare, X
} from 'lucide-react'
import { generate24hHRData } from '../../data/mockData'
import { formatTimeAgo } from '../../lib/utils'
import type { Employee } from '../../types'
import { useMemo } from 'react'
import { useApp } from '../../contexts/AppContext'

interface EmployeeDetailModalProps {
  employee: Employee | null
  onClose: () => void
  onAlert: (name: string) => void
}

// ✨ Metric karta — label yorqin, qiymat katta
function MetricCard({ icon, label, value, unit, color }: {
  icon: React.ReactNode; label: string; value: string | number; unit?: string; color: string
}) {
  return (
    <div className="bg-white/6 rounded-xl p-3.5 border border-white/10">
      <div className={`mb-2 ${color}`}>{icon}</div>
      <div className="text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">{label}</div>
      <div className="text-xl font-black text-white">
        {value}
        {unit && <span className="text-xs font-normal ml-1 text-slate-400">{unit}</span>}
      </div>
    </div>
  )
}

const STATUS_LABELS: Record<string, string> = {
  normal: 'Normal', elevated: 'Elevated', critical: 'Critical', resting: 'Resting',
}

export function EmployeeDetailModal({ employee, onClose, onAlert }: EmployeeDetailModalProps) {
  const { t, isDark } = useApp()

  const hrData = useMemo(
    () => (employee ? generate24hHRData(employee.hr) : []),
    [employee]
  )
  const stressData = useMemo(
    () => employee ? [{
      name: 'Stress',
      value: employee.stress,
      fill: employee.stress >= 80 ? '#ef4444' : employee.stress >= 60 ? '#f59e0b' : '#10b981',
    }] : [],
    [employee]
  )

  if (!employee) return null

  const tooltipStyle = {
    background: isDark ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(99,102,241,0.2)'}`,
    borderRadius: '12px',
    fontSize: '12px',
  }

  return (
    <Dialog open={!!employee} onClose={onClose} size="2xl">
      <div className="p-6">

        {/* ✨ HEADER — Avatar | Info | Badge | X TUGMA — hammasi bir qatorda */}
        <div className="flex items-start gap-4 mb-5">
          <Avatar
            initials={employee.initials}
            colorClass={employee.avatarColor}
            size="lg"
            online={employee.watchOnline}
          />

          {/* Ism va ma'lumot */}
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-white leading-tight">{employee.name}</h2>
            <p className="text-sm text-slate-300 mt-0.5">
              {employee.position} · {employee.department}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <Clock size={11} className="text-slate-500" />
              <span className="text-xs text-slate-400">
                {t('lastSync')}: {formatTimeAgo(employee.lastSync)}
              </span>
              {employee.watchOnline
                ? <span className="text-xs text-emerald-400 font-semibold">● {t('onlineStatus')}</span>
                : <span className="text-xs text-red-400 font-semibold">○ {t('offlineStatus')}</span>
              }
            </div>
          </div>

          {/* ✨ Badge + X tugma — alohida ustun, tiqilmaydi */}
          <div className="flex flex-col items-end gap-2 flex-shrink-0">
            {/* X tugma — yuqorida */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/6 hover:bg-white/12 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            {/* Badge — pastda */}
            <div className="flex flex-col gap-1.5 items-end">
              <Badge variant={employee.status as 'normal' | 'elevated' | 'critical' | 'resting'}>
                {STATUS_LABELS[employee.status]}
              </Badge>
              {employee.fallDetected && (
                <Badge variant="critical">
                  <AlertTriangle size={10} />
                  {t('fallDetected')}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* ✨ LIVE ECG */}
        <div
          className="mb-5 rounded-xl p-3 border"
          style={{
            background: 'rgba(0,0,0,0.3)',
            borderColor: employee.status === 'critical'
              ? 'rgba(239,68,68,0.45)'
              : 'rgba(99,102,241,0.25)',
            boxShadow: employee.status === 'critical'
              ? '0 0 30px rgba(239,68,68,0.12) inset'
              : undefined,
          }}
        >
          <div className="flex items-center justify-between mb-2 px-1">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${employee.status === 'critical' ? 'pulse-dot-red' : 'pulse-dot'}`} />
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">{t('live')} ECG</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart size={12} className={employee.status === 'critical' ? 'text-red-400' : 'text-emerald-400'} />
              <span className={`text-xl font-black ${employee.status === 'critical' ? 'text-red-400' : 'text-white'}`}>
                {employee.hr}
              </span>
              <span className="text-sm text-slate-400">bpm</span>
            </div>
          </div>
          <EcgCanvas
            width={680} height={70}
            status={employee.status}
            bpm={employee.hr}
            active={employee.watchOnline}
            className="w-full"
            color={
              employee.status === 'critical' ? '#f87171'
              : employee.status === 'elevated' ? '#fbbf24'
              : isDark ? '#34d399' : '#6366f1'
            }
          />
        </div>

        {/* ✨ Fall alert */}
        {employee.fallDetected && (
          <div className="mb-4 flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
            <AlertTriangle size={18} className="text-red-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-300">{t('fallDetected')}</p>
              <p className="text-xs text-red-400/80 mt-0.5">{t('fallDesc')}</p>
            </div>
            <Button variant="danger" size="sm" className="ml-auto flex-shrink-0" onClick={() => onAlert(employee.name)}>
              <MessageSquare size={12} />
              {t('alertSupervisor')}
            </Button>
          </div>
        )}

        {/* ✨ 6 ta metrik karta */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-5">
          <MetricCard icon={<Heart size={16} />} label={t('heartRate')} value={employee.hr} unit="bpm"
            color={employee.status === 'critical' ? 'text-red-400' : employee.status === 'elevated' ? 'text-amber-400' : 'text-emerald-400'} />
          <MetricCard icon={<Droplets size={16} />} label={t('bloodOxygen')} value={employee.spo2} unit="%"
            color={employee.spo2 < 95 ? 'text-red-400' : 'text-cyan-400'} />
          <MetricCard icon={<Zap size={16} />} label={t('stress')} value={employee.stress} unit="/100"
            color={employee.stress >= 80 ? 'text-red-400' : employee.stress >= 60 ? 'text-amber-400' : 'text-violet-400'} />
          <MetricCard icon={<Footprints size={16} />} label={t('steps')} value={employee.steps.toLocaleString()}
            color="text-blue-400" />
          <MetricCard icon={<Flame size={16} />} label={t('calories')} value={employee.calories.toLocaleString()} unit="kcal"
            color="text-orange-400" />
          <MetricCard icon={<BatteryMedium size={16} />} label={t('battery')} value={employee.battery} unit="%"
            color={employee.battery <= 20 ? 'text-red-400' : employee.battery <= 40 ? 'text-amber-400' : 'text-emerald-400'} />
        </div>

        {/* ✨ Chartlar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 24h HR chart */}
          <div className="lg:col-span-2 bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <Activity size={14} className="text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t('heartRate24h')}
              </span>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={hrData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 135]} tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#94a3b8' }} itemStyle={{ color: '#818cf8' }} />
                <Area type="monotone" dataKey="hr" stroke="#6366f1" strokeWidth={2.5} fill="url(#hrGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Stress + Sleep */}
          <div className="flex flex-col gap-3">
            {/* Stress radial */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-violet-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  {t('stressLevel')}
                </span>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <ResponsiveContainer width={100} height={100}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%"
                      data={stressData} startAngle={90} endAngle={-270}>
                      <RadialBar dataKey="value" cornerRadius={4} background={{ fill: 'rgba(255,255,255,0.08)' }} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-white">{employee.stress}</span>
                    <span className="text-[10px] text-slate-400">/100</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sleep */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Moon size={14} className="text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  {t('sleepQuality')}
                </span>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: t('deepSleep'), value: 22, color: 'bg-indigo-500' },
                  { label: t('lightSleep'), value: 45, color: 'bg-violet-500' },
                  { label: t('rem'),        value: 18, color: 'bg-cyan-500' },
                  { label: t('awake'),      value: 15, color: 'bg-slate-600' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-xs">
                    <span className="w-20 flex-shrink-0 text-slate-300 font-medium">{s.label}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.value * 4}%` }} />
                    </div>
                    <span className="w-8 text-right text-slate-300 font-semibold">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </Dialog>
  )
}
