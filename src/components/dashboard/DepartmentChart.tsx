import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card'
import { Building2 } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'
import type { DepartmentStat } from '../../types'

interface DepartmentChartProps {
  data: DepartmentStat[]
}

const BAR_COLORS: Record<string, string> = {
  Security: '#818cf8',
  Boarding: '#34d399',
  Baggage: '#f59e0b',
  Maintenance: '#22d3ee',
  Admin: '#f472b6',
}

// Department nomlarini tarjima qilish
const DEPT_TRANSLATIONS: Record<string, Record<string, string>> = {
  uz: { Security: 'Xavfsizlik', Boarding: 'Posadka', Baggage: 'Bagaj', Maintenance: 'Texnik', Admin: 'Admin' },
  ru: { Security: 'Охрана', Boarding: 'Посадка', Baggage: 'Багаж', Maintenance: 'Технич.', Admin: 'Админ' },
  en: { Security: 'Security', Boarding: 'Boarding', Baggage: 'Baggage', Maintenance: 'Maintenance', Admin: 'Admin' },
}

function CustomTooltip({ active, payload, labels }: {
  active?: boolean
  payload?: Array<{ payload: DepartmentStat }>
  labels: { healthScore: string; avgHR: string; avgSpo2: string; staff: string }
}) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-slate-900/95 border border-white/10 rounded-xl px-4 py-3 shadow-2xl backdrop-blur-md">
      <p className="text-xs font-bold text-slate-200 mb-2">{d.department}</p>
      <div className="space-y-1 text-xs">
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">{labels.healthScore}</span>
          <span className="text-white font-bold">{d.healthScore}/100</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">{labels.avgHR}</span>
          <span className="text-white font-bold">{d.avgHR} bpm</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">{labels.avgSpo2}</span>
          <span className="text-white font-bold">{d.avgSpo2}%</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">{labels.staff}</span>
          <span className="text-white font-bold">{d.employeeCount}</span>
        </div>
      </div>
    </div>
  )
}

export function DepartmentChart({ data }: DepartmentChartProps) {
  const { t, lang } = useApp()
  const deptNames = DEPT_TRANSLATIONS[lang] ?? DEPT_TRANSLATIONS['uz']

  // X o'qi uchun tarjima qilingan data
  const translatedData = data.map((d) => ({
    ...d,
    displayName: deptNames[d.department] ?? d.department,
  }))

  const tooltipLabels = {
    healthScore: t('healthScore'),
    avgHR: t('avgHeartRate'),
    avgSpo2: 'SpO₂',
    staff: t('employees'),
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/15">
            <Building2 size={15} className="text-emerald-400" />
          </div>
          <CardTitle>{t('deptHealthOverview')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={translatedData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="displayName"
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false} tickLine={false}
            />
            <Tooltip
              content={<CustomTooltip labels={tooltipLabels} />}
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            />
            <Bar dataKey="healthScore" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.department}
                  fill={BAR_COLORS[entry.department] ?? '#818cf8'}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-3">
          {data.map((d) => (
            <div key={d.department} className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: BAR_COLORS[d.department] }} />
              {deptNames[d.department] ?? d.department}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
