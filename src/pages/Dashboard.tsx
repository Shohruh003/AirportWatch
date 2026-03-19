// ✨ Main dashboard page — the crown jewel
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Users, Heart, AlertTriangle, Wifi } from 'lucide-react'
import { StatCard } from '../components/dashboard/StatCard'
import { AvgHRChart } from '../components/dashboard/AvgHRChart'
import { DepartmentChart } from '../components/dashboard/DepartmentChart'
import { StatusPieChart } from '../components/dashboard/StatusPieChart'
import { EmployeeTable } from '../components/dashboard/EmployeeTable'
import { EmployeeCard } from '../components/dashboard/EmployeeCard'
import { EmployeeDetailModal } from '../components/dashboard/EmployeeDetailModal'
import { departmentStats, statusDistribution } from '../data/mockData'
import { useApp } from '../contexts/AppContext'
import type { Employee } from '../types'

interface DashboardProps {
  employees: Employee[]
  onAlertToast: (msg: string) => void
}

type ViewMode = 'table' | 'cards'

export function Dashboard({ employees, onAlertToast }: DashboardProps) {
  const { t } = useApp()
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('table')

  const stats = useMemo(() => ({
    activeCount: employees.filter((e) => e.watchOnline).length,
    avgHR: Math.round(employees.reduce((s, e) => s + e.hr, 0) / employees.length),
    criticalCount: employees.filter((e) => e.status === 'critical').length,
    onlinePercent: parseFloat(
      ((employees.filter((e) => e.watchOnline).length / employees.length) * 100).toFixed(1)
    ),
  }), [employees])


  return (
    <div className="p-5 space-y-5 min-h-full">
      {/* ✨ Page title */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {t('operationsDashboard')}
          </h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {t('realTimeMonitoring')} · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        {stats.criticalCount > 0 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2"
          >
            <div className="pulse-dot-red w-2 h-2 rounded-full" />
            <span className="text-sm font-semibold text-red-400">
              {stats.criticalCount} {t('criticalAlerts')}
            </span>
          </motion.div>
        )}
      </div>

      {/* ✨ Hero stat cards with count-up animation */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          label={t('activeEmployees')} value={248}
          icon={<Users size={20} />}
          gradientClass="stat-card-gradient-1"
          iconBgClass="bg-indigo-500/20" iconColorClass="text-indigo-400"
          trend={{ value: 3.2, label: t('vsYesterday'), up: true }}
          index={0}
        />
        <StatCard
          label={t('avgHeartRate')} value={stats.avgHR} suffix=" bpm"
          icon={<Heart size={20} />}
          gradientClass="stat-card-gradient-2"
          iconBgClass="bg-emerald-500/20" iconColorClass="text-emerald-400"
          trend={{ value: 1.8, label: t('vsLastHour'), up: false }}
          index={1}
        />
        <StatCard
          label={t('criticalAlerts') + ' 🔥'} value={stats.criticalCount}
          icon={<AlertTriangle size={20} />}
          gradientClass="stat-card-gradient-3"
          iconBgClass="bg-red-500/20" iconColorClass="text-red-400"
          index={2}
        />
        <StatCard
          label={t('watchesOnline')} value={964} suffix="%"
          icon={<Wifi size={20} />}
          gradientClass="stat-card-gradient-4"
          iconBgClass="bg-cyan-500/20" iconColorClass="text-cyan-400"
          trend={{ value: 0.4, label: t('vsYesterday'), up: true }}
          index={3} isPercent={true}
        />
      </motion.div>

      {/* ✨ Charts row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="grid grid-cols-1 xl:grid-cols-3 gap-4"
      >
        <AvgHRChart employees={employees} />
        <DepartmentChart data={departmentStats} />
        <StatusPieChart data={statusDistribution} total={statusDistribution.reduce((s, d) => s + d.value, 0)} />
      </motion.div>

      {/* ✨ View toggle: Table | Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{t('employees')}</span>
          <div className="flex items-center gap-1 glass rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'table' ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              ☰ {t('employee')} List
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'cards' ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              ⊞ ECG Cards
            </button>
          </div>
        </div>

        {viewMode === 'table' ? (
          <EmployeeTable employees={employees} onViewDetails={setSelectedEmployee} />
        ) : (
          /* ✨ ECG Card grid — each card has live ECG animation */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {employees.map((emp, i) => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                index={i}
                onClick={() => setSelectedEmployee(emp)}
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* ✨ Employee detail modal */}
      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        onAlert={(name) => onAlertToast(`🚨 Supervisor alerted for ${name}`)}
      />
    </div>
  )
}
