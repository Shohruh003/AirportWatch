import { motion } from 'framer-motion'
import { FileBarChart2, Download, Calendar, TrendingUp } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { useApp } from '../contexts/AppContext'

const REPORTS_DATA = [
  { titleKey: 'Kunlik Sog\'liq Xulosasi', titleRu: 'Ежедневная сводка здоровья', titleEn: 'Daily Health Summary', date: '2026-03-17', type: 'PDF', size: '2.4 MB', icon: '📋' },
  { titleKey: 'Haftalik Biometrik Trendlar', titleRu: 'Недельные биометрические тренды', titleEn: 'Weekly Biometric Trends', date: '10–17 Mart', type: 'PDF', size: '5.1 MB', icon: '📈' },
  { titleKey: 'Kritik Hodisalar Hisoboti', titleRu: 'Отчёт о критических инцидентах', titleEn: 'Critical Incidents Report', date: '2026 Mart', type: 'PDF', size: '1.8 MB', icon: '⚠️' },
  { titleKey: 'Bo\'limlar Taqqoslash', titleRu: 'Сравнение отделов', titleEn: 'Department Comparison', date: 'Q1 2026', type: 'XLSX', size: '3.2 MB', icon: '🏢' },
  { titleKey: 'Soat Batareya Holati', titleRu: 'Состояние батарей часов', titleEn: 'Watch Battery Status', date: 'Bugun', type: 'CSV', size: '0.4 MB', icon: '🔋' },
  { titleKey: 'Uyqu Sifati Tahlili', titleRu: 'Анализ качества сна', titleEn: 'Sleep Quality Analysis', date: 'Oxirgi 30 kun', type: 'PDF', size: '4.7 MB', icon: '🌙' },
]

export function Reports() {
  const { t, lang } = useApp()

  const getTitle = (r: typeof REPORTS_DATA[0]) =>
    lang === 'ru' ? r.titleRu : lang === 'en' ? r.titleEn : r.titleKey

  return (
    <div className="p-5 space-y-5">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('reportsTitle')}
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('reportsDesc')}</p>
      </motion.div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: t('reportsGenerated'), value: '248', icon: FileBarChart2, color: 'text-indigo-400' },
          { label: t('thisMonth'),        value: '34',  icon: Calendar,      color: 'text-emerald-400' },
          { label: t('trendReports'),     value: '12',  icon: TrendingUp,    color: 'text-violet-400' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <stat.icon size={18} className={stat.color} />
                <div>
                  <div className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Report list */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {REPORTS_DATA.map((report, i) => (
          <motion.div
            key={report.titleEn}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card hover className="p-4">
              <CardContent className="p-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{report.icon}</span>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{getTitle(report)}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{report.date}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded px-1.5 py-0.5 font-bold">
                          {report.type}
                        </span>
                        <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-300">
                    <Download size={13} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
