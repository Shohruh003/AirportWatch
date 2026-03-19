// ✨ Full employees page
import { useState } from 'react'
import { motion } from 'framer-motion'
import { EmployeeTable } from '../components/dashboard/EmployeeTable'
import { EmployeeDetailModal } from '../components/dashboard/EmployeeDetailModal'
import { useApp } from '../contexts/AppContext'
import type { Employee } from '../types'

interface EmployeesProps {
  employees: Employee[]
  onAlertToast: (msg: string) => void
}

export function Employees({ employees, onAlertToast }: EmployeesProps) {
  const { t } = useApp()
  const [selected, setSelected] = useState<Employee | null>(null)

  return (
    <div className="p-5 space-y-5">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>{t('allEmployees')}</h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{employees.length} {t('registeredWearers')}</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <EmployeeTable employees={employees} onViewDetails={setSelected} />
      </motion.div>

      <EmployeeDetailModal
        employee={selected}
        onClose={() => setSelected(null)}
        onAlert={(name) => onAlertToast(`🚨 ${t('supervisorAlertedFor')} ${name}`)}
      />
    </div>
  )
}
