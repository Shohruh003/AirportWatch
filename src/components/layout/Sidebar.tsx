// ✨ Collapsible glassmorphism sidebar with i18n
import {
  LayoutDashboard, Users, Activity, Bell,
  Building2, FileBarChart2, Settings, Plane, Wifi,
  UserCircle2, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useApp } from '../../contexts/AppContext'
import type { PageName } from '../../types'
import type { TranslationKey } from '../../i18n/translations'

interface SidebarProps {
  activePage: PageName
  onNavigate: (page: PageName) => void
  alertCount: number
  collapsed: boolean
  onToggleCollapse: () => void
}

const navItems: { id: PageName; key: TranslationKey; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'dashboard',    key: 'dashboard',   icon: LayoutDashboard },
  { id: 'employees',    key: 'employees',   icon: Users },
  { id: 'live-metrics', key: 'liveMetrics', icon: Activity },
  { id: 'alerts',       key: 'alerts',      icon: Bell },
  { id: 'departments',  key: 'departments', icon: Building2 },
  { id: 'reports',      key: 'reports',     icon: FileBarChart2 },
]

const bottomItems: { id: PageName; key: TranslationKey; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'my-profile', key: 'myProfile', icon: UserCircle2 },
  { id: 'settings',   key: 'settings',  icon: Settings },
]

export function Sidebar({ activePage, onNavigate, alertCount, collapsed, onToggleCollapse }: SidebarProps) {
  const { t } = useApp()

  return (
    <aside
      className="flex-shrink-0 h-screen sticky top-0 flex flex-col glass border-r transition-[width] duration-300 ease-in-out"
      style={{
        width: collapsed ? 64 : 240,
        borderColor: 'var(--border-color)',
        overflow: 'hidden',
      }}
    >
      {/* ✨ Logo */}
      <div
        className="flex items-center border-b flex-shrink-0 transition-all duration-300"
        style={{
          borderColor: 'var(--border-color)',
          padding: collapsed ? '20px 0' : '20px',
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: collapsed ? 0 : 12,
        }}
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-900/40 flex-shrink-0">
          <Plane size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <div className="text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>AirportWatch</div>
            <div className="text-xs leading-tight" style={{ color: 'var(--text-muted)' }}>GalaxFit3 Monitor</div>
          </div>
        )}
      </div>

      {/* ✨ Main nav */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {navItems.map(({ id, key, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            title={collapsed ? t(key) : undefined}
            className={cn(
              'nav-item w-full text-left transition-all duration-200',
              collapsed ? 'justify-center px-0' : '',
              activePage === id && 'active',
            )}
            style={{ gap: collapsed ? 0 : undefined }}
          >
            <Icon size={16} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{t(key)}</span>}
            {id === 'alerts' && alertCount > 0 && (
              <span
                className={cn(
                  'text-xs bg-red-500 text-white rounded-full font-bold flex items-center justify-center flex-shrink-0',
                  collapsed ? 'absolute top-1 right-1 w-4 h-4 text-[9px]' : 'ml-auto w-5 h-5',
                )}
              >
                {alertCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* ✨ Divider */}
      <div className="mx-3 border-t" style={{ borderColor: 'var(--border-color)' }} />

      {/* ✨ Bottom nav (Profile + Settings) */}
      <nav className="p-2 space-y-0.5">
        {bottomItems.map(({ id, key, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            title={collapsed ? t(key) : undefined}
            className={cn(
              'nav-item w-full text-left transition-all duration-200',
              collapsed ? 'justify-center px-0' : '',
              activePage === id && 'active',
            )}
            style={{ gap: collapsed ? 0 : undefined }}
          >
            <Icon size={16} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{t(key)}</span>}
          </button>
        ))}
      </nav>

      {/* ✨ Footer: status + collapse toggle */}
      <div className="p-3 border-t flex-shrink-0" style={{ borderColor: 'var(--border-color)' }}>
        {!collapsed && (
          <div className="mb-3 space-y-1.5">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Wifi size={12} className="text-emerald-500 flex-shrink-0" />
              <span className="truncate">{t('backendMock')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="pulse-dot w-2 h-2 rounded-full flex-shrink-0" />
              <span className="text-xs text-emerald-400 font-medium truncate">{t('systemOnline')}</span>
            </div>
          </div>
        )}

        {/* Collapse toggle button */}
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer hover:bg-white/8"
          style={{ color: 'var(--text-secondary)' }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed
            ? <ChevronRight size={16} />
            : <><ChevronLeft size={14} /><span>Yig'ish</span></>
          }
        </button>
      </div>
    </aside>
  )
}
