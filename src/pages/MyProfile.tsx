// ✨ My Profile — Personal health dashboard (reference design)
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  RadialBarChart, RadialBar,
} from 'recharts'
import {
  Heart, Droplets, Zap, Footprints, Flame, Battery,
  Moon, Activity, Shield, Clock, Wifi,
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { EcgCanvas } from '../components/dashboard/EcgCanvas'
import type { TranslationKey } from '../i18n/translations'

/* ── Static data ─────────────────────────────────────── */
const ADMIN = {
  name: 'Azizbek Rahimov', hr: 72, spo2: 98, stress: 28,
  steps: 9240, calories: 1920, battery: 87, bmi: 22.4,
  healthScore: 94, age: 34,
  position:   { uz: 'Administrator · Boshqaruv', ru: 'Администратор · Управление', en: 'Administrator · Admin' },
}

const SLEEP_DATA: { key: TranslationKey; value: number; color: string }[] = [
  { key: 'deepSleep',  value: 31, color: '#6366f1' },
  { key: 'lightSleep', value: 46, color: '#a855f7' },
  { key: 'rem',        value: 18, color: '#22d3ee' },
  { key: 'awake',      value: 5,  color: '#64748b' },
]

function gen24h() {
  return Array.from({ length: 24 }, (_, h) => {
    const base = h < 6 ? 58 : h < 9 ? 72 : h < 12 ? 80 : h < 14 ? 76 : h < 18 ? 82 : h < 22 ? 74 : 64
    return { time: `${String(h).padStart(2, '0')}:00`, hr: base + Math.round((Math.random() - 0.5) * 10) }
  })
}

/* ── Metric card ─────────────────────────────────────── */
function MetricCard({ icon: Icon, label, value, unit, color }: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string; value: string | number; unit?: string; color: string
}) {
  return (
    <div className="rounded-2xl p-4 flex flex-col gap-2"
      style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-md)' }}>
      <Icon size={18} className={color} />
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-secondary)' }}>{label}</div>
        <div className="text-2xl font-black leading-none" style={{ color: 'var(--text-primary)' }}>
          {value}
          {unit && <span className="text-sm font-normal ml-1" style={{ color: 'var(--text-secondary)' }}>{unit}</span>}
        </div>
      </div>
    </div>
  )
}

/* ── Tooltip ─────────────────────────────────────────── */
function GlassTip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)' }} className="rounded-xl px-3 py-2 text-xs">
      <div className="text-slate-400">{label}</div>
      <div className="font-bold text-base text-white">{payload[0].value} bpm</div>
    </div>
  )
}

/* ── Main ────────────────────────────────────────────── */
export function MyProfile() {
  const { t, lang, isDark } = useApp()
  const hrData = useMemo(gen24h, [])

  const stressScore = ADMIN.stress
  const stressColor = stressScore < 40 ? '#10b981' : stressScore < 70 ? '#f59e0b' : '#ef4444'

  return (
    <div className="h-full flex flex-col p-5 gap-4" style={{ minHeight: 0 }}>

      {/* ── ROW 1: Profile header ── */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 flex-shrink-0">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-900/40">
            AR
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[var(--bg-base)]" />
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-white leading-tight">{ADMIN.name}</h1>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Shield size={10} className="text-indigo-400" />{ADMIN.position[lang]}</span>
            <span className="flex items-center gap-1"><Clock size={10} /> {t('age')}: <span className="text-slate-200 font-semibold ml-0.5">{ADMIN.age}</span></span>
            <span className="flex items-center gap-1 text-emerald-400"><Wifi size={10} />{t('onlineStatus')}</span>
          </div>
        </div>
        {/* Health badge */}
        <div className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-bold text-emerald-400" style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}>
          {t('excellentHealth')} · {ADMIN.healthScore}/100
        </div>
      </motion.div>

      {/* ── ROW 2: ECG strip ── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.06 }}
        className="flex-shrink-0 rounded-2xl overflow-hidden flex items-center"
        style={{ height: 110, background: 'rgba(4,8,20,0.8)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Left label */}
        <div className="flex-shrink-0 px-4 flex flex-col gap-1 border-r border-white/8 h-full justify-center" style={{ width: 130 }}>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">{t('live')} ECG</span>
          </div>
          <div className="text-3xl font-black text-white">{ADMIN.hr}</div>
          <div className="text-xs text-slate-500">bpm</div>
        </div>
        {/* ECG canvas - full remaining width, theme-aware color */}
        <div className="flex-1 h-full overflow-hidden">
          <EcgCanvas
            bpm={ADMIN.hr}
            status="normal"
            height={110}
            width={1800}
            color={isDark ? '#34d399' : '#6366f1'}
          />
        </div>
        {/* Right bpm */}
        <div className="flex-shrink-0 px-4 flex items-center gap-1.5 border-l border-white/8 h-full">
          <Heart size={14} className="text-emerald-400" />
          <span className="text-lg font-black text-white">{ADMIN.hr} <span className="text-xs font-normal text-slate-400">bpm</span></span>
        </div>
      </motion.div>

      {/* ── ROW 3: 6 metric cards ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-6 gap-3 flex-shrink-0" style={{ height: 100 }}>
        <MetricCard icon={Heart}      label={t('heartRate')}    value={ADMIN.hr}    unit="bpm"  color="text-rose-400" />
        <MetricCard icon={Droplets}   label={t('bloodOxygen')}  value={ADMIN.spo2}  unit="%"    color="text-sky-400" />
        <MetricCard icon={Zap}        label={t('stress')}        value={ADMIN.stress} unit="/100" color="text-amber-400" />
        <MetricCard icon={Footprints} label={t('steps')}         value={ADMIN.steps.toLocaleString()} color="text-violet-400" />
        <MetricCard icon={Flame}      label={t('caloriesBurned')} value={ADMIN.calories.toLocaleString()} unit="kcal" color="text-orange-400" />
        <MetricCard icon={Battery}    label={t('battery')}       value={`${ADMIN.battery}%`} color="text-teal-400" />
      </motion.div>

      {/* ── ROW 4: Charts ── */}
      <div className="flex-1 grid gap-4" style={{ gridTemplateColumns: '1fr 280px', minHeight: 260 }}>

        {/* 24h HR chart */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}
          className="rounded-2xl p-4 flex flex-col min-h-0"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-md)' }}>
          <div className="flex items-center gap-2 mb-3 flex-shrink-0">
            <Activity size={14} className="text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{t('heartRate24h')}</span>
          </div>
          {/* absolute wrapper — recharts tavsiya qilgan pattern */}
          <div style={{ position: 'relative', flex: 1, minHeight: 0 }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hrData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="hrLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} interval={3} />
                  <YAxis domain={[48, 114]} tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} />
                  <Tooltip content={<GlassTip />} />
                  <Line type="monotone" dataKey="hr" stroke="url(#hrLine)" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Right column: Stress + Sleep */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.17 }}
          className="flex flex-col gap-3">

          {/* Stress gauge */}
          <div className="rounded-2xl p-4 flex flex-col items-center flex-shrink-0"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-md)' }}>
            <div className="flex items-center gap-2 w-full mb-2">
              <Zap size={13} className="text-amber-400" />
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{t('stressLevel')}</span>
            </div>
            <div className="relative" style={{ width: 96, height: 96 }}>
              <RadialBarChart width={96} height={96} innerRadius="65%" outerRadius="100%"
                data={[{ value: stressScore, fill: stressColor }]}
                startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={6} background={{ fill: 'rgba(255,255,255,0.06)' }} />
              </RadialBarChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black" style={{ color: stressColor }}>{stressScore}</span>
                <span className="text-[10px] text-slate-500">/100</span>
              </div>
            </div>
            <div className="mt-1 text-xs font-semibold text-emerald-400">{t('normal')}</div>
          </div>

          {/* Sleep quality */}
          <div className="rounded-2xl p-4 flex-1 flex flex-col min-h-0"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-md)' }}>
            <div className="flex items-center gap-2 mb-3 flex-shrink-0">
              <Moon size={13} className="text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{t('sleepQuality')}</span>
            </div>
            <div className="flex-1 flex flex-col justify-between">
              {SLEEP_DATA.map((s) => (
                <div key={String(s.key)} className="flex items-center gap-2">
                  <span className="text-xs w-20 flex-shrink-0" style={{ color: 'var(--text-secondary)' }}>{t(s.key)}</span>
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-md)' }}>
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.color }} />
                  </div>
                  <span className="text-xs font-bold w-8 text-right flex-shrink-0" style={{ color: 'var(--text-primary)' }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
