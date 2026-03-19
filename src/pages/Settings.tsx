// ✨ Settings page
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Settings as SettingsIcon, Bell, Shield, Wifi, Moon, Globe, Save } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { useApp } from '../contexts/AppContext'

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer ${on ? 'bg-indigo-500' : 'bg-white/15'}`}
    >
      <span
        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${on ? 'translate-x-5' : 'translate-x-0.5'}`}
      />
    </button>
  )
}

export function Settings() {
  const { t } = useApp()
  const [settings, setSettings] = useState({
    criticalAlerts: true,
    emailReports: true,
    autoSync: true,
    fallDetection: true,
    darkMode: true,
    soundAlerts: false,
    vibration: true,
    dataRetention: '90',
    syncInterval: '30',
  })

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as 'criticalAlerts'] }))
  }

  const SECTIONS = [
    {
      titleKey: 'notifications' as const,
      icon: Bell,
      items: [
        { key: 'criticalAlerts', labelKey: 'criticalHealthAlerts' as const, descKey: 'criticalHealthDesc' as const },
        { key: 'emailReports',   labelKey: 'emailReports' as const,         descKey: 'emailReportsDesc' as const },
        { key: 'soundAlerts',    labelKey: 'soundAlerts' as const,           descKey: 'soundAlertsDesc' as const },
        { key: 'vibration',      labelKey: 'vibration' as const,             descKey: 'vibrationDesc' as const },
      ],
    },
    {
      titleKey: 'watchSync' as const,
      icon: Wifi,
      items: [
        { key: 'autoSync',       labelKey: 'autoSync' as const,              descKey: 'autoSyncDesc' as const },
        { key: 'fallDetection',  labelKey: 'fallDetectionSetting' as const,  descKey: 'fallDetectionDesc' as const },
      ],
    },
    {
      titleKey: 'display' as const,
      icon: Moon,
      items: [
        { key: 'darkMode',       labelKey: 'darkMode' as const,              descKey: 'darkModeDesc' as const },
      ],
    },
  ]

  return (
    <div className="p-5 space-y-5 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-0.5">
          <SettingsIcon size={18} className="text-slate-400" />
          <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('settingsTitle')}</h1>
        </div>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('settingsDesc')}</p>
      </motion.div>

      {SECTIONS.map((section, si) => (
        <motion.div
          key={section.titleKey}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: si * 0.1 }}
        >
          <Card>
            <div className="p-4 border-b border-white/8 flex items-center gap-2">
              <section.icon size={15} className="text-indigo-400" />
              <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{t(section.titleKey)}</span>
            </div>
            <div className="divide-y divide-white/6">
              {section.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between px-4 py-3.5">
                  <div>
                    <div className="text-sm" style={{ color: 'var(--text-primary)' }}>{t(item.labelKey)}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{t(item.descKey)}</div>
                  </div>
                  <Toggle
                    on={settings[item.key as keyof typeof settings] as boolean}
                    onChange={() => toggle(item.key as keyof typeof settings)}
                  />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}

      {/* Data settings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card>
          <div className="p-4 border-b border-white/8 flex items-center gap-2">
            <Shield size={15} className="text-indigo-400" />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{t('dataPrivacy')}</span>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('dataRetention')}</label>
              <input
                type="number"
                value={settings.dataRetention}
                onChange={(e) => setSettings((p) => ({ ...p, dataRetention: e.target.value }))}
                className="mt-1 block w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/60"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            <div>
              <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('syncInterval')}</label>
              <input
                type="number"
                value={settings.syncInterval}
                onChange={(e) => setSettings((p) => ({ ...p, syncInterval: e.target.value }))}
                className="mt-1 block w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/60"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="flex items-center gap-3">
        <Button variant="primary" size="md">
          <Save size={14} />
          {t('saveSettings')}
        </Button>
        <span className="text-xs text-slate-600 flex items-center gap-1">
          <Globe size={11} />
          v2.4.1 · Mock Mode
        </span>
      </div>
    </div>
  )
}
