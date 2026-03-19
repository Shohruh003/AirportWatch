import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card'
import { PieChart as PieIcon } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'
import type { StatusCount } from '../../types'

interface StatusPieChartProps {
  data: StatusCount[]
  total: number
}

// Status nomlarini tarjima kaliti bilan bog'laymiz
const STATUS_KEYS: Record<string, 'normal' | 'elevated' | 'critical' | 'resting'> = {
  Normal:   'normal',
  Elevated: 'elevated',
  Critical: 'critical',
  Resting:  'resting',
}

import type { TranslationKey } from '../../i18n/translations'

function CustomTooltip({ active, payload, t }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: StatusCount }>
  t: (k: TranslationKey) => string
}) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  const key = STATUS_KEYS[p.name]
  return (
    <div className="bg-slate-900/95 border border-white/10 rounded-xl px-4 py-3 shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.payload.color }} />
        <span className="text-slate-300">{key ? t(key) : p.name}:</span>
        <span className="text-white font-bold">{p.value}</span>
      </div>
    </div>
  )
}

export function StatusPieChart({ data, total }: StatusPieChartProps) {
  const { t } = useApp()

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-violet-500/15">
            <PieIcon size={15} className="text-violet-400" />
          </div>
          <CardTitle>{t('statusDistribution')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex items-center gap-4">
          {/* Donut chart */}
          <div className="relative flex-shrink-0">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%" cy="50%"
                  innerRadius={50} outerRadius={72}
                  paddingAngle={3} dataKey="value" strokeWidth={0}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip t={t} />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-2xl font-black text-slate-100">{total}</div>
              <div className="text-[10px] text-slate-500 font-medium">{t('employees')}</div>
            </div>
          </div>

          {/* Legend — tarjima qilingan nom */}
          <div className="flex-1 space-y-3">
            {data.map((item) => {
              const key = STATUS_KEYS[item.name]
              return (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-slate-400">{key ? t(key) : item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200">{item.value}</span>
                    <span className="text-[10px] text-slate-600">
                      {Math.round((item.value / total) * 100)}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
