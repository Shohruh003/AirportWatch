// ✨ Root App — brings it all together with i18n + theme
import { useState, useCallback, useEffect } from 'react'
import { Toaster, toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { AppProvider, useApp } from './contexts/AppContext'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { Dashboard } from './pages/Dashboard'
import { Employees } from './pages/Employees'
import { LiveMetrics } from './pages/LiveMetrics'
import { Alerts } from './pages/Alerts'
import { Departments } from './pages/Departments'
import { Reports } from './pages/Reports'
import { Settings } from './pages/Settings'
import { MyProfile } from './pages/MyProfile'
import { employees as initialEmployees, alerts, simulateLiveUpdate } from './data/mockData'
import type { Employee, PageName } from './types'

// ✨ Inner app (uses context)
function AppInner() {
  const { t, isDark } = useApp()
  const [page, setPage] = useState<PageName>('dashboard')
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [syncing, setSyncing] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return localStorage.getItem('aw_sidebar') === 'collapsed' } catch { return false }
  })

  useEffect(() => {
    try { localStorage.setItem('aw_sidebar', sidebarCollapsed ? 'collapsed' : 'expanded') } catch { /* */ }
  }, [sidebarCollapsed])

  const alertCount = alerts.filter((a) => !a.resolved).length

  const handleSimulate = useCallback(() => {
    const updated = simulateLiveUpdate(employees)
    setEmployees(updated)
    const n = Math.floor(Math.random() * 5) + 2
    toast.success(`📡 ${n} ${t('watchesUpdated')}`, {
      description: 'Live data synchronized successfully',
      duration: 3000,
    })
  }, [employees, t])

  const handleSyncAll = useCallback(() => {
    setSyncing(true)
    toast.loading(`🔄 ${t('syncingWatches')}`, { id: 'sync' })
    setTimeout(() => {
      setSyncing(false)
      setEmployees((prev) => prev.map((e) => ({ ...e, lastSync: new Date().toISOString() })))
      toast.success(`✅ ${t('allSynced')}`, { id: 'sync', description: `248/248 ${t('devicesOnline')}` })
    }, 2200)
  }, [t])

  const handleEmergency = useCallback(() => {
    toast.error(`🚨 ${t('emergencySent')}`, {
      description: t('supervisorsNotified'),
      duration: 5000,
    })
  }, [t])

  const handleExport = useCallback(() => {
    toast.info(`📄 ${t('generatingPdf')}`, { duration: 3000 })
    setTimeout(() => {
      toast.success(`✅ ${t('reportReady')}`, { description: 'airport_health_report_2026.pdf' })
    }, 2500)
  }, [t])

  const handleAlertToast = useCallback((msg: string) => {
    toast.error(msg, { duration: 4000 })
  }, [])

  const renderPage = () => {
    switch (page) {
      case 'dashboard':    return <Dashboard employees={employees} onAlertToast={handleAlertToast} />
      case 'employees':    return <Employees employees={employees} onAlertToast={handleAlertToast} />
      case 'live-metrics': return <LiveMetrics employees={employees} />
      case 'alerts':       return <Alerts />
      case 'departments':  return <Departments employees={employees} />
      case 'reports':      return <Reports />
      case 'settings':     return <Settings />
      case 'my-profile':   return <MyProfile />
      default:             return <Dashboard employees={employees} onAlertToast={handleAlertToast} />
    }
  }

  return (
    <>
      {/* ✨ Sonner toast */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(99,102,241,0.2)'}`,
            color: isDark ? '#f1f5f9' : '#0f172a',
            backdropFilter: 'blur(12px)',
            borderRadius: '12px',
            padding: '14px 16px',
            boxShadow: isDark
              ? '0 8px 32px rgba(0,0,0,0.5)'
              : '0 8px 32px rgba(99,102,241,0.15)',
          },
          classNames: {
            // ✨ description matni aniq ko'rinsin
            description: isDark
              ? '!text-slate-300 !text-xs !mt-1'
              : '!text-slate-500 !text-xs !mt-1',
            title: isDark ? '!text-slate-100 !font-semibold' : '!text-slate-900 !font-semibold',
          },
        }}
      />

      {/* ✨ Ambient background gradients */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 15% 10%, var(--ambient-1) 0%, transparent 45%),
            radial-gradient(ellipse at 85% 85%, var(--ambient-2) 0%, transparent 45%)
          `,
          transition: 'background-image 0.3s ease',
        }}
      />

      {/* ✨ Main layout */}
      {page === 'my-profile' ? (
        /* ── Full-screen profile (no sidebar/topbar/footer) ── */
        <div className="h-screen overflow-hidden relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key="my-profile" className="h-full"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}>
              <MyProfile />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex h-screen overflow-hidden relative z-10">
          <Sidebar
            activePage={page}
            onNavigate={setPage}
            alertCount={alertCount}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          />

          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <Topbar
              onSimulate={handleSimulate}
              onSyncAll={handleSyncAll}
              onEmergency={handleEmergency}
              onExport={handleExport}
              alertCount={alertCount}
              syncing={syncing}
            />

            <main className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={page}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="min-h-full"
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>

            <footer
              className="border-t px-5 py-2 flex items-center justify-between text-[11px] flex-shrink-0"
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
            >
              <span>{t('mockMode')}</span>
              <span>{t('copyright')}</span>
            </footer>
          </div>
        </div>
      )}
    </>
  )
}

// ✨ Root: wrap with AppProvider (language + theme)
export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
