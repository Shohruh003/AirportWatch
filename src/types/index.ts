// ✨ Core domain types for AirportWatch GalaxFit3 Monitor

export type Department = 'Security' | 'Boarding' | 'Baggage' | 'Maintenance' | 'Admin'

export type EmployeeStatus = 'normal' | 'elevated' | 'critical' | 'resting'

export type AlertType = 'critical_hr' | 'low_spo2' | 'fall_detected' | 'high_stress' | 'low_battery'

export interface Employee {
  id: string
  name: string
  position: string
  department: Department
  initials: string          // For avatar display
  avatarColor: string       // Tailwind bg class
  hr: number                // Heart rate in bpm
  spo2: number              // Blood oxygen saturation %
  stress: number            // Stress level 0–100
  steps: number             // Steps today
  calories: number          // Calories burned
  battery: number           // Watch battery %
  status: EmployeeStatus
  lastSync: string          // ISO date string
  fallDetected: boolean
  watchOnline: boolean
  hrHistory: number[]       // Last 30 min heart rate values
}

export interface HRDataPoint {
  time: string
  [key: string]: number | string
}

export interface DepartmentStat {
  department: string
  avgHR: number
  avgSpo2: number
  healthScore: number
  employeeCount: number
}

export interface StatusCount {
  name: string
  value: number
  color: string
}

export interface AlertItem {
  id: string
  employeeId: string
  employeeName: string
  type: AlertType
  message: string
  timestamp: string
  severity: 'critical' | 'warning' | 'info'
  resolved: boolean
}

export type PageName = 'dashboard' | 'employees' | 'live-metrics' | 'alerts' | 'departments' | 'reports' | 'settings' | 'my-profile'
