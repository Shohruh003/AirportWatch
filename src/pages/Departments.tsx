import { motion } from 'framer-motion'
import { Building2, Users, Heart, Shield } from 'lucide-react'
import { departmentStats } from '../data/mockData'
import { useApp } from '../contexts/AppContext'
import type { Employee } from '../types'

const DEPT_COLORS: Record<string, string> = {
  Security: '#818cf8', Boarding: '#34d399', Baggage: '#f59e0b',
  Maintenance: '#22d3ee', Admin: '#f472b6',
}

const DEPT_TRANSLATIONS: Record<string, Record<string, string>> = {
  uz: { Security: 'Xavfsizlik', Boarding: 'Posadka', Baggage: 'Bagaj', Maintenance: 'Texnik Xizmat', Admin: 'Boshqaruv' },
  ru: { Security: 'Охрана', Boarding: 'Посадка', Baggage: 'Багаж', Maintenance: 'Техническая служба', Admin: 'Администрация' },
  en: { Security: 'Security', Boarding: 'Boarding', Baggage: 'Baggage', Maintenance: 'Maintenance', Admin: 'Admin' },
}

interface DepartmentsProps {
  employees: Employee[]
}

export function Departments({ employees }: DepartmentsProps) {
  const { t, lang } = useApp()
  const deptNames = DEPT_TRANSLATIONS[lang] ?? DEPT_TRANSLATIONS['uz']

  return (
    <div className="p-5 space-y-5">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('departmentsTitle')}
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('departmentsDesc')}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {departmentStats.map((dept, i) => {
          const color = DEPT_COLORS[dept.department] ?? '#818cf8'
          const criticalCount = employees.filter(
            (e) => e.department === dept.department && e.status === 'critical'
          ).length

          return (
            <motion.div
              key={dept.department}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-5 border"
              style={{ borderColor: `${color}25` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 size={15} style={{ color }} />
                    <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {deptNames[dept.department] ?? dept.department}
                    </h3>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {dept.employeeCount} {t('employees')}
                  </p>
                </div>
                {criticalCount > 0 && (
                  <div className="flex items-center gap-1 bg-red-500/15 border border-red-500/30 rounded-lg px-2 py-1">
                    <Shield size={11} className="text-red-400" />
                    <span className="text-xs text-red-400 font-bold">
                      {criticalCount} {t('criticalWord')}
                    </span>
                  </div>
                )}
              </div>

              {/* Health score */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span style={{ color: 'var(--text-secondary)' }}>{t('healthScore')}</span>
                  <span className="font-bold" style={{ color }}>{dept.healthScore}/100</span>
                </div>
                <div className="h-2 bg-white/8 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${dept.healthScore}%`, backgroundColor: color }}
                  />
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white/4 rounded-lg p-2.5 text-center">
                  <Heart size={12} className="mx-auto mb-1" style={{ color }} />
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{dept.avgHR}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{t('avgBpm')}</div>
                </div>
                <div className="bg-white/4 rounded-lg p-2.5 text-center">
                  <div className="text-[10px] mb-1" style={{ color: 'var(--text-secondary)' }}>SpO₂</div>
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{dept.avgSpo2}%</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{t('average')}</div>
                </div>
                <div className="bg-white/4 rounded-lg p-2.5 text-center">
                  <Users size={12} className="mx-auto mb-1" style={{ color: 'var(--text-secondary)' }} />
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{dept.employeeCount}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{t('staff')}</div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
