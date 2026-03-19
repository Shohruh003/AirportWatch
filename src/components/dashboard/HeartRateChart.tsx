import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card'
import { Activity } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'
import type { HRDataPoint, Employee } from '../../types'

interface HeartRateChartProps {
  data: HRDataPoint[]
  employeeNames: Employee[]
}

const LINE_COLORS = [
  '#f87171', // red — critical
  '#fb923c', // orange
  '#f59e0b', // amber
  '#818cf8', // indigo
  '#34d399', // emerald
  '#f472b6', // pink
  '#22d3ee', // cyan
  '#a78bfa', // violet
  '#4ade80', // green
  '#38bdf8', // sky
]

const CustomTooltip = ({ active, payload, label, agoLabel }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
  agoLabel: string
}) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900/95 border border-white/10 rounded-xl px-4 py-3 shadow-2xl backdrop-blur-md">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label} {agoLabel}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-slate-300">{p.name}:</span>
          <span className="text-white font-bold">{p.value} bpm</span>
        </div>
      ))}
    </div>
  )
}

export function HeartRateChart({ data, employeeNames }: HeartRateChartProps) {
  const { t } = useApp()

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/15">
              <Activity size={15} className="text-indigo-400" />
            </div>
            <CardTitle>{t('heartRateTrend')}</CardTitle>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="pulse-dot w-2 h-2 rounded-full" />
            <span className="text-xs text-emerald-400 font-medium">{t('last30min')}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="time"
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false} tickLine={false} interval={4}
            />
            <YAxis
              domain={[55, 130]}
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false} tickLine={false}
            />
            <Tooltip content={<CustomTooltip agoLabel={t('last30min')} />} />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }}
              formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
            />
            {employeeNames.map((emp, i) => (
              <Line
                key={emp.id}
                type="monotone"
                dataKey={emp.name.split(' ')[0]}
                stroke={LINE_COLORS[i % LINE_COLORS.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
