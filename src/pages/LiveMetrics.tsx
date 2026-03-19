// ✨ Live Metrics page — bigger charts
import { motion } from 'framer-motion'
import { HeartRateChart } from '../components/dashboard/HeartRateChart'
import { DepartmentChart } from '../components/dashboard/DepartmentChart'
import { generateHRTrendData, departmentStats, STATUS_PRIORITY } from '../data/mockData'
import type { Employee } from '../types'
import { Activity, TrendingUp } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

interface LiveMetricsProps {
  employees: Employee[]
}

export function LiveMetrics({ employees }: LiveMetricsProps) {
  const { t } = useApp()
  const hrData = generateHRTrendData(employees)

  return (
    <div className="p-5 space-y-5">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('liveMetricsTitle')}</h1>
          <div className="flex items-center gap-1.5">
            <div className="pulse-dot w-2 h-2 rounded-full" />
            <span className="text-xs text-emerald-400 font-semibold uppercase tracking-widest">{t('live')}</span>
          </div>
        </div>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('liveMetricsDesc')}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{t('heartRateTrends')}</span>
            </div>
            <HeartRateChart data={hrData} employeeNames={[...employees].sort((a,b)=>(STATUS_PRIORITY[a.status]??4)-(STATUS_PRIORITY[b.status]??4)).slice(0,10)} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-emerald-400" />
              <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{t('deptHealthScores')}</span>
            </div>
            <DepartmentChart data={departmentStats} />
          </div>
        </motion.div>

        {/* ✨ Individual HR mini-cards */}
        <div className="lg:col-span-2">
          <div className="glass rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-secondary)' }}>
              {t('currentReadings')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {employees.map((emp) => {
                const color = emp.status === 'critical' ? 'text-red-400 border-red-500/30 bg-red-500/5'
                  : emp.status === 'elevated' ? 'text-amber-400 border-amber-500/30 bg-amber-500/5'
                  : emp.status === 'resting' ? 'text-slate-400 border-slate-600/30 bg-slate-700/10'
                  : 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5'

                return (
                  <div key={emp.id} className={`rounded-xl p-3 border text-center ${color}`}>
                    <div className="text-xs text-slate-500 truncate mb-1">{emp.name.split(' ')[0]}</div>
                    <div className="text-2xl font-black">{emp.hr}</div>
                    <div className="text-[10px] font-medium">bpm</div>
                    <div className="text-[10px] text-slate-600 mt-1">{emp.spo2}% SpO₂</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
