// My Profile — Camera background + always-visible HUD
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Flame, Droplets, Moon, Activity, Footprints,
  Shield, Wifi, VideoOff,
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { EcgCanvas } from '../components/dashboard/EcgCanvas'

interface Profile {
  name: string; initials: string; gradient: string
  hr: number; hrMin: number; hrMax: number; hrAvg: number
  spo2: number; steps: number; calories: number; sleep: string
  workouts: number; records: number; healthScore: number
  statusColor: string
  position: { uz: string; ru: string; en: string }
}

const ADMIN: Profile = {
  name: 'Azizbek Rahimov', initials: 'AR', gradient: 'from-indigo-500 to-violet-600',
  hr: 81, hrMin: 67, hrMax: 87, hrAvg: 78, spo2: 98,
  steps: 9240, calories: 1920, sleep: '7:28', workouts: 2, records: 145,
  healthScore: 94, statusColor: '#10b981',
  position: { uz: 'Administrator · Boshqaruv', ru: 'Администратор · Управление', en: 'Administrator · Admin' },
}

export function MyProfile() {
  const { t, lang, isDark } = useApp()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [camError, setCamError] = useState(false)
  const profile = ADMIN

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play()
        }
      })
      .catch(() => setCamError(true))
    return () => {
      if (videoRef.current?.srcObject)
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop())
    }
  }, [])

  const fmtSteps = (n: number) => n.toLocaleString('en-US')

  const CARDS = [
    { icon: Footprints, color: '#10b981', label: t('steps'),           value: fmtSteps(profile.steps),              sub: t('today') },
    { icon: Flame,      color: '#f97316', label: t('caloriesBurned'),  value: fmtSteps(profile.calories),           sub: t('today') },
    { icon: Heart,      color: '#f43f5e', label: t('heartRate'),       value: String(profile.hr),    unit: 'bpm',   sub: `${profile.hrMin}–${profile.hrMax}`, subRed: true },
    { icon: Droplets,   color: '#0ea5e9', label: 'SpO₂',               value: String(profile.spo2),  unit: '%',     sub: t('today') },
    { icon: Moon,       color: '#a855f7', label: t('totalSleepLabel'), value: profile.sleep,         unit: 'h',     sub: t('today') },
    { icon: Activity,   color: '#6366f1', label: t('avgHrToday'),      value: String(profile.hrAvg), unit: 'bpm',   sub: t('today') },
  ]

  const ecgStatus = profile.hr >= 90 ? 'elevated' : 'normal'

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">

      {/* Camera feed */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scaleX(-1)' }}
        muted playsInline
      />

      {/* Camera error fallback */}
      {camError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' }}>
          <VideoOff size={48} className="text-slate-600" />
          <p className="text-sm text-slate-500">{t('cameraNotFound')}</p>
        </div>
      )}

      {/* Dark vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)' }} />

      {/* HUD widget — bottom right, always visible */}
      <div className="absolute bottom-5 right-5 flex flex-col gap-2" style={{ width: 580 }}>

        {/* Header */}
        <AnimatePresence mode="wait">
          <motion.div
            key={profile.name}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="flex items-center justify-between px-4 py-2.5 rounded-2xl"
            style={{ background: 'rgba(10,12,25,0.82)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${profile.gradient} flex items-center justify-center text-white text-sm font-black`}>
                  {profile.initials}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0a0c19]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white leading-tight">{profile.name}</div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1"><Shield size={8} className="text-indigo-400" />{profile.position[lang]}</span>
                  <span className="flex items-center gap-1 text-emerald-400"><Wifi size={8} />{t('onlineStatus')}</span>
                </div>
              </div>
            </div>
            <div className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: profile.statusColor }}>
              {t('excellentHealth')} · {profile.healthScore}/100
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ECG strip */}
        <div className="rounded-2xl overflow-hidden flex items-stretch"
          style={{ height: 100, background: 'rgba(4,8,18,0.88)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex-shrink-0 px-5 flex flex-col justify-center gap-1 border-r border-white/8" style={{ width: 150 }}>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">{t('live')} ECG</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={profile.hr}
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}>
                <div className="text-3xl font-black text-white leading-none">{profile.hr}</div>
                <div className="text-xs text-slate-400">bpm</div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex-1 overflow-hidden">
            <EcgCanvas key={profile.name} bpm={profile.hr} status={ecgStatus} height={100} width={430}
              color={isDark ? '#34d399' : '#6366f1'} />
          </div>
        </div>

        {/* 8 cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={profile.name + '-cards'}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-3 gap-2"
          >
            {CARDS.map((c, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="rounded-xl px-3 py-3 flex flex-col gap-1.5"
                style={{ background: 'rgba(10,12,25,0.82)', backdropFilter: 'blur(16px)', border: `1px solid ${c.color}28` }}>
                <div className="flex items-center gap-1.5">
                  <c.icon size={12} style={{ color: c.color }} />
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-200 truncate">{c.label}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-white leading-none">{c.value}</span>
                  {c.unit && <span className="text-xs text-slate-300">{c.unit}</span>}
                </div>
                <div className={`text-[10px] font-semibold ${c.subRed ? 'text-rose-400' : 'text-slate-300'}`}>{c.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>


      </div>

    </div>
  )
}
