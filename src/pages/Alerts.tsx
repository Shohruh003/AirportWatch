// ✨ Alerts page with severity levels
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, CheckCircle, Info, Bell, X, Shield } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { alerts } from '../data/mockData'
import { formatTimeAgo } from '../lib/utils'
import { useApp } from '../contexts/AppContext'
import type { AlertItem } from '../types'
import type { TranslationKey } from '../i18n/translations'

const SEVERITY_CONFIG = {
  critical: {
    icon: AlertTriangle,
    color: 'text-red-400',
    bg: 'bg-red-500/8 border-red-500/25',
    badge: 'critical' as const,
  },
  warning: {
    icon: Bell,
    color: 'text-amber-400',
    bg: 'bg-amber-500/8 border-amber-500/20',
    badge: 'elevated' as const,
  },
  info: {
    icon: Info,
    color: 'text-blue-400',
    bg: 'bg-blue-500/8 border-blue-500/20',
    badge: 'resting' as const,
  },
}

const TYPE_KEYS: Record<AlertItem['type'], TranslationKey> = {
  critical_hr:    'alertTypeCriticalHr',
  low_spo2:       'alertTypeLowSpo2',
  fall_detected:  'alertTypeFallDetected',
  high_stress:    'alertTypeHighStress',
  low_battery:    'alertTypeLowBattery',
}

const FILTER_KEYS: Record<'all' | 'active' | 'resolved', TranslationKey> = {
  all:      'all',
  active:   'active',
  resolved: 'resolved',
}

export function Alerts() {
  const { t } = useApp()
  const [alertList, setAlertList] = useState<AlertItem[]>(alerts)
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('active')

  const resolve = (id: string) => {
    setAlertList((prev) => prev.map((a) => a.id === id ? { ...a, resolved: true } : a))
  }

  const resolveAll = () => {
    setAlertList((prev) => prev.map((a) => ({ ...a, resolved: true })))
  }

  const filtered = alertList.filter((a) => {
    if (filter === 'active') return !a.resolved
    if (filter === 'resolved') return a.resolved
    return true
  })

  const activeCount = alertList.filter((a) => !a.resolved).length

  return (
    <div className="p-5 space-y-5">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('alertsTitle')}</h1>
              {activeCount > 0 && (
                <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">{activeCount}</span>
              )}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('alertsDesc')}</p>
          </div>
          {activeCount > 0 && (
            <Button variant="secondary" size="sm" onClick={resolveAll}>
              <CheckCircle size={13} />
              {t('resolveAll')}
            </Button>
          )}
        </div>
      </motion.div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {(['all', 'active', 'resolved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              filter === f
                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {t(FILTER_KEYS[f])} {f === 'active' && `(${activeCount})`}
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-slate-500"
            >
              <Shield size={48} className="opacity-20 mb-3" />
              <p className="text-sm">{t('noAlerts')}</p>
              <p className="text-xs text-slate-600 mt-1">{t('allSystemsNormal')}</p>
            </motion.div>
          ) : (
            filtered.map((alert, i) => {
              const cfg = SEVERITY_CONFIG[alert.severity]
              const Icon = cfg.icon

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`border rounded-xl p-4 flex items-start gap-3 ${cfg.bg} ${alert.resolved ? 'opacity-50' : ''}`}
                >
                  <Icon size={16} className={`${cfg.color} mt-0.5 flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm font-semibold text-slate-200">{alert.employeeName}</span>
                      <Badge variant={cfg.badge}>{t(TYPE_KEYS[alert.type])}</Badge>
                      {alert.resolved && (
                        <Badge variant="default">
                          <CheckCircle size={10} /> {t('resolvedLabel')}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-400">{alert.message}</p>
                    <p className="text-xs text-slate-600 mt-1">{formatTimeAgo(alert.timestamp)}</p>
                  </div>
                  {!alert.resolved && (
                    <button
                      onClick={() => resolve(alert.id)}
                      className="p-1.5 rounded-lg hover:bg-white/8 text-slate-600 hover:text-slate-300 transition-colors cursor-pointer flex-shrink-0"
                      title={t('markResolved')}
                    >
                      <X size={14} />
                    </button>
                  )}
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
