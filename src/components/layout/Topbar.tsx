// ✨ Premium topbar with language + theme switcher
import { Bell, RefreshCw, Zap, AlertTriangle, Download, Radio, Sun, Moon, Globe } from 'lucide-react'
import { Button } from '../ui/button'
import { Avatar } from '../ui/avatar'
import { cn } from '../../lib/utils'
import { useApp } from '../../contexts/AppContext'
import type { Lang } from '../../i18n/translations'

interface TopbarProps {
  onSimulate: () => void
  onSyncAll: () => void
  onEmergency: () => void
  onExport: () => void
  alertCount: number
  syncing: boolean
}

const LANG_OPTIONS: { value: Lang; label: string; flag: string }[] = [
  { value: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { value: 'ru', label: 'Русский', flag: '🇷🇺' },
  { value: 'en', label: 'English', flag: '🇬🇧' },
]

export function Topbar({ onSimulate, onSyncAll, onEmergency, onExport, alertCount, syncing }: TopbarProps) {
  const { t, lang, setLang, toggleTheme, isDark } = useApp()

  return (
    <header
      className="h-16 glass border-b flex items-center px-5 gap-3 sticky top-0 z-30 flex-shrink-0"
      style={{ borderColor: 'var(--border-color)' }}
    >
      {/* ✨ Left: Brand */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <div className="pulse-dot w-2 h-2 rounded-full flex-shrink-0" />
            <span className="text-xs text-emerald-400 font-semibold uppercase tracking-widest">{t('live')}</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="min-w-0 hidden md:block">
            <span className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
              {t('airportName')}
            </span>
            <span className="text-slate-600 text-sm"> • </span>
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('controlCenter')}</span>
          </div>
        </div>
      </div>

      {/* ✨ Right: Actions */}
      <div className="flex items-center gap-1.5">
        {/* Emergency Broadcast */}
        <Button variant="danger" size="sm" onClick={onEmergency} className="hidden lg:inline-flex">
          <Radio size={13} />
          {t('emergency')}
        </Button>

        {/* Export */}
        <Button variant="secondary" size="sm" onClick={onExport} className="hidden lg:inline-flex">
          <Download size={13} />
          {t('exportPdf')}
        </Button>

        {/* Sync All */}
        <Button variant="secondary" size="sm" onClick={onSyncAll}>
          <RefreshCw size={13} className={cn(syncing && 'animate-spin')} />
          <span className="hidden sm:inline">{t('syncAll')}</span>
        </Button>

        {/* Simulate Live */}
        <Button variant="primary" size="sm" onClick={onSimulate}>
          <Zap size={13} />
          <span className="hidden sm:inline">{t('simulateLive')}</span>
        </Button>

        {/* ✨ Language switcher */}
        <div className="relative flex items-center">
          <div className="flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-lg p-0.5">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setLang(opt.value)}
                title={opt.label}
                className={cn(
                  'flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer',
                  lang === opt.value
                    ? 'bg-indigo-500/25 text-indigo-300'
                    : 'text-slate-500 hover:text-slate-300'
                )}
              >
                <span>{opt.flag}</span>
                <span className="hidden xl:inline">{opt.value.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ✨ Theme toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="p-2 rounded-lg hover:bg-white/8 transition-colors cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          {isDark
            ? <Sun size={17} className="text-amber-400" />
            : <Moon size={17} className="text-indigo-400" />
          }
        </button>

        {/* Globe icon for language (mobile) */}
        <Globe size={15} className="hidden text-slate-600" />

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg hover:bg-white/8 transition-colors cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
          <Bell size={17} />
          {alertCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {alertCount > 9 ? '9+' : alertCount}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-white/10" />

        {/* User info */}
        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{t('adminName')}</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t('administrator')}</div>
          </div>
          <Avatar initials="AR" colorClass="bg-gradient-to-br from-indigo-500 to-violet-600" size="sm" online={true} />
        </div>

        {/* Alert icon for mobile */}
        {alertCount > 0 && (
          <div className="lg:hidden flex items-center gap-1 text-xs text-red-400">
            <AlertTriangle size={14} />
            <span>{alertCount}</span>
          </div>
        )}
      </div>
    </header>
  )
}
