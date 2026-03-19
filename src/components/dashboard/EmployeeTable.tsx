import { useState, useMemo } from 'react'
import {
  useReactTable, getCoreRowModel, getFilteredRowModel,
  getSortedRowModel, flexRender,
  type ColumnDef, type SortingState,
} from '@tanstack/react-table'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, ChevronUp, ChevronDown, ChevronsUpDown,
  Eye, AlertTriangle, Battery, BatteryLow, Zap, Filter
} from 'lucide-react'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { formatTimeAgo } from '../../lib/utils'
import { useApp } from '../../contexts/AppContext'
import type { Employee, Department, EmployeeStatus } from '../../types'

interface EmployeeTableProps {
  employees: Employee[]
  onViewDetails: (employee: Employee) => void
}

const DEPARTMENTS: Department[] = ['Security', 'Boarding', 'Baggage', 'Maintenance', 'Admin']
const STATUSES: EmployeeStatus[] = ['normal', 'elevated', 'critical', 'resting']

const DEPT_TRANSLATIONS: Record<string, Record<string, string>> = {
  uz: { Security: 'Xavfsizlik', Boarding: 'Posadka', Baggage: 'Bagaj', Maintenance: 'Texnik', Admin: 'Admin' },
  ru: { Security: 'Охрана', Boarding: 'Посадка', Baggage: 'Багаж', Maintenance: 'Технич.', Admin: 'Админ' },
  en: { Security: 'Security', Boarding: 'Boarding', Baggage: 'Baggage', Maintenance: 'Maintenance', Admin: 'Admin' },
}

function BatteryIcon({ level }: { level: number }) {
  const color = level <= 20 ? 'text-red-400' : level <= 40 ? 'text-amber-400' : 'text-emerald-400'
  const Icon = level <= 20 ? BatteryLow : Battery
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${color}`}>
      <Icon size={12} />
      {level}%
    </span>
  )
}

function HRCell({ value, status }: { value: number; status: EmployeeStatus }) {
  const color = status === 'critical' ? 'text-red-400' : status === 'elevated' ? 'text-amber-400' : 'text-slate-200'
  return (
    <span className={`font-bold tabular-nums ${color}`}>
      {value}
      <span className="text-[10px] font-normal text-slate-500 ml-0.5">bpm</span>
    </span>
  )
}

export function EmployeeTable({ employees, onViewDetails }: EmployeeTableProps) {
  const { t, lang } = useApp()
  const deptNames = DEPT_TRANSLATIONS[lang] ?? DEPT_TRANSLATIONS['uz']

  const [globalFilter, setGlobalFilter] = useState('')
  const [deptFilter, setDeptFilter] = useState<Department | 'All'>('All')
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | 'All'>('All')
  const [criticalOnly, setCriticalOnly] = useState(false)
  const [sorting, setSorting] = useState<SortingState>([])

  const statusLabels: Record<EmployeeStatus, string> = {
    normal:   `● ${t('normal')}`,
    elevated: `▲ ${t('elevated')}`,
    critical: `⚠ ${t('critical')}`,
    resting:  `◐ ${t('resting')}`,
  }

  const filteredData = useMemo(() => {
    return employees.filter((emp) => {
      const matchSearch =
        globalFilter === '' ||
        emp.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
        emp.position.toLowerCase().includes(globalFilter.toLowerCase()) ||
        emp.department.toLowerCase().includes(globalFilter.toLowerCase())
      const matchDept = deptFilter === 'All' || emp.department === deptFilter
      const matchStatus = statusFilter === 'All' || emp.status === statusFilter
      const matchCritical = !criticalOnly || emp.status === 'critical'
      return matchSearch && matchDept && matchStatus && matchCritical
    })
  }, [employees, globalFilter, deptFilter, statusFilter, criticalOnly])

  const columns = useMemo<ColumnDef<Employee>[]>(
    () => [
      {
        id: 'employee',
        header: t('employee'),
        accessorFn: (row) => row.name,
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <Avatar
              initials={row.original.initials}
              colorClass={row.original.avatarColor}
              size="sm"
              online={row.original.watchOnline}
            />
            <div>
              <div className="text-sm font-semibold text-slate-200 whitespace-nowrap">{row.original.name}</div>
              <div className="text-xs text-slate-500 whitespace-nowrap">{row.original.position}</div>
            </div>
          </div>
        ),
        enableSorting: true,
      },
      {
        accessorKey: 'department',
        header: t('dept'),
        cell: ({ getValue }) => (
          <span className="text-xs text-slate-400 font-medium">
            {deptNames[getValue<string>()] ?? getValue<string>()}
          </span>
        ),
      },
      {
        accessorKey: 'hr',
        header: t('heartRate'),
        cell: ({ row }) => <HRCell value={row.original.hr} status={row.original.status} />,
        enableSorting: true,
      },
      {
        accessorKey: 'spo2',
        header: 'SpO₂',
        cell: ({ getValue }) => {
          const v = getValue<number>()
          const color = v < 95 ? 'text-red-400' : v < 97 ? 'text-amber-400' : 'text-slate-200'
          return <span className={`text-sm font-bold tabular-nums ${color}`}>{v}<span className="text-[10px] text-slate-500">%</span></span>
        },
        enableSorting: true,
      },
      {
        accessorKey: 'stress',
        header: t('stress'),
        cell: ({ getValue }) => {
          const v = getValue<number>()
          const color = v >= 80 ? 'bg-red-500' : v >= 60 ? 'bg-amber-500' : 'bg-emerald-500'
          return (
            <div className="flex items-center gap-2">
              <div className="w-14 h-1.5 rounded-full bg-white/8 overflow-hidden">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${v}%` }} />
              </div>
              <span className="text-xs text-slate-400 tabular-nums w-6">{v}</span>
            </div>
          )
        },
      },
      {
        accessorKey: 'steps',
        header: t('steps'),
        cell: ({ getValue }) => (
          <span className="text-xs text-slate-300 tabular-nums">{getValue<number>().toLocaleString()}</span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: 'calories',
        header: t('calories'),
        cell: ({ getValue }) => (
          <span className="text-xs text-slate-400 tabular-nums">{getValue<number>().toLocaleString()}</span>
        ),
      },
      {
        accessorKey: 'battery',
        header: t('battery'),
        cell: ({ getValue }) => <BatteryIcon level={getValue<number>()} />,
        enableSorting: true,
      },
      {
        accessorKey: 'status',
        header: t('status'),
        cell: ({ getValue, row }) => (
          <div className="flex items-center gap-1.5">
            <Badge variant={getValue<EmployeeStatus>()}>
              {statusLabels[getValue<EmployeeStatus>()]}
            </Badge>
            {row.original.fallDetected && (
              <span title={t('fallDetected')} className="text-red-400">
                <AlertTriangle size={12} />
              </span>
            )}
          </div>
        ),
      },
      {
        accessorKey: 'lastSync',
        header: t('lastSync'),
        cell: ({ getValue }) => (
          <span className="text-[11px] text-slate-500 whitespace-nowrap">{formatTimeAgo(getValue<string>())}</span>
        ),
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(row.original)}
            className="text-indigo-400 hover:text-indigo-300"
          >
            <Eye size={13} />
            <span className="hidden xl:inline">{t('details')}</span>
          </Button>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onViewDetails, lang]
  )

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const SortIcon = ({ colId }: { colId: string }) => {
    const col = table.getColumn(colId)
    if (!col?.getCanSort()) return null
    const sorted = col.getIsSorted()
    if (sorted === 'asc') return <ChevronUp size={12} className="text-indigo-400" />
    if (sorted === 'desc') return <ChevronDown size={12} className="text-indigo-400" />
    return <ChevronsUpDown size={11} className="text-slate-600" />
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      {/* Filter toolbar */}
      <div className="p-4 border-b border-white/8 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
          <Filter size={14} className="text-indigo-400" />
          <span>{t('employees')}</span>
          <span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
            ({filteredData.length}/{employees.length})
          </span>
        </div>

        <div className="flex-1 min-w-[180px] max-w-sm">
          <Input
            placeholder={t('searchPlaceholder')}
            icon={<Search size={14} />}
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </div>

        {/* Department filter */}
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value as Department | 'All')}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/60 cursor-pointer"
        >
          <option value="All">{t('allDepartments')}</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{deptNames[d] ?? d}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as EmployeeStatus | 'All')}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/60 cursor-pointer"
        >
          <option value="All">{t('allStatus')}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{t(s)}</option>
          ))}
        </select>

        <Button
          variant={criticalOnly ? 'danger' : 'secondary'}
          size="sm"
          onClick={() => setCriticalOnly(!criticalOnly)}
        >
          <Zap size={12} />
          {t('criticalOnly')}
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/6">
              {table.getHeaderGroups()[0].headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap"
                  style={{ color: 'var(--text-muted)', minWidth: header.id === 'employee' ? 200 : undefined }}
                >
                  {header.isPlaceholder ? null : (
                    <div
                      className={`flex items-center gap-1 ${header.column.getCanSort() ? 'cursor-pointer select-none hover:text-slate-300' : ''}`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      <SortIcon colId={header.id} />
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3" style={{ color: 'var(--text-muted)' }}>
                      <Search size={32} className="opacity-30" />
                      <p className="text-sm">{t('noAlerts')}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row, i) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.2 }}
                    className="border-b border-white/4 transition-colors cursor-pointer"
                    style={{ '--hover-bg': 'var(--row-hover)' } as React.CSSProperties}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--row-hover)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '' }}
                    onClick={() => onViewDetails(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  )
}
