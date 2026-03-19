// ✨ Average HR chart — all employees combined, clean area chart
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { Activity, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card'
import { useApp } from '../../contexts/AppContext'
import type { Employee } from '../../types'

interface AvgHRChartProps {
  employees: Employee[]
}

function buildData(employees: Employee[]) {
  // Use hrHistory (30 min) — average across all employees per minute
  return Array.from({ length: 30 }, (_, i) => {
    const values = employees.map(e => e.hrHistory[i] ?? e.hr)
    const avg = Math.round(values.reduce((s, v) => s + v, 0) / values.length)
    const max = Math.max(...values)
    const min = Math.min(...values)
    return { time: `${i}m`, avg, max, min }
  })
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900/95 border border-white/10 rounded-xl px-4 py-3 shadow-2xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-slate-300">{p.name}:</span>
          <span className="text-white font-bold">{p.value} bpm</span>
        </div>
      ))}
    </div>
  )
}

export function AvgHRChart({ employees }: AvgHRChartProps) {
  const { t } = useApp()
  const data = buildData(employees)

  const currentAvg = data[data.length - 1]?.avg ?? 0
  const prevAvg    = data[0]?.avg ?? 0
  const delta      = currentAvg - prevAvg
  const isUp       = delta >= 0

  const criticalCount  = employees.filter(e => e.status === 'critical').length
  const elevatedCount  = employees.filter(e => e.status === 'elevated').length

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/15">
              <Activity size={15} className="text-indigo-400" />
            </div>
            <CardTitle>{t('avgHeartRate')}</CardTitle>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="pulse-dot w-2 h-2 rounded-full" />
            <span className="text-xs text-emerald-400 font-medium">{t('last30min')}</span>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-black text-indigo-300">{currentAvg}</span>
            <span className="text-xs text-slate-500">bpm</span>
            <span className={`flex items-center gap-0.5 text-xs font-semibold ml-1 ${isUp ? 'text-rose-400' : 'text-emerald-400'}`}>
              {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {Math.abs(delta)}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs ml-auto">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              <span className="text-slate-400">{t('critical')}:</span>
              <span className="font-bold text-red-400">{criticalCount}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
              <span className="text-slate-400">{t('elevated')}:</span>
              <span className="font-bold text-amber-400">{elevatedCount}</span>
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <ResponsiveContainer width="100%" height={175}>
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="avgHRGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#818cf8" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="maxGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#f87171" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#f87171" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
            <YAxis domain={[50, 140]} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />

            {/* Normal zone reference */}
            <ReferenceLine y={100} stroke="rgba(248,113,113,0.3)" strokeDasharray="4 3" />
            <ReferenceLine y={60}  stroke="rgba(148,163,184,0.2)"  strokeDasharray="4 3" />

            {/* Max band (top boundary) */}
            <Area
              type="monotone" dataKey="max"
              stroke="rgba(248,113,113,0.4)" strokeWidth={1}
              fill="url(#maxGrad)" dot={false}
              name="Max"
            />
            {/* Average — main line */}
            <Area
              type="monotone" dataKey="avg"
              stroke="#818cf8" strokeWidth={2.5}
              fill="url(#avgHRGrad)" dot={false}
              activeDot={{ r: 5, strokeWidth: 0, fill: '#818cf8' }}
              name={t('average')}
            />
            {/* Min band (bottom boundary) */}
            <Area
              type="monotone" dataKey="min"
              stroke="rgba(52,211,153,0.35)" strokeWidth={1}
              fill="none" dot={false}
              name="Min"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
