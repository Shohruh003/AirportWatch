// ✨ 200 ta xodim bilan realistic mock data
import type { Employee, HRDataPoint, DepartmentStat, StatusCount, AlertItem } from '../types'

function genHRHistory(base: number, variability: number): number[] {
  return Array.from({ length: 30 }, () =>
    Math.round(base + (Math.random() - 0.5) * variability * 2)
  )
}

function minutesAgo(mins: number): string {
  return new Date(Date.now() - mins * 60 * 1000).toISOString()
}

// ✨ Ismlar ro'yxati — O'zbek, Rus, qorishiq
const FIRST_NAMES_UZ = [
  'Sardor','Jamshid','Bekzod','Otabek','Murod','Jasur','Sherzod','Bobur','Ulugbek','Firdavs',
  'Dilshod','Sanjar','Nodir','Zafar','Ibrohim','Abdulloh','Mansur','Ravshan','Kamol','Eldor',
  'Alisher','Mirzo','Shuhrat','Bahodir','Doniyor','Islom','Husayn','Saidakbar','Tohir','Vohid',
]
const LAST_NAMES_UZ = [
  'Karimov','Azizov','Toshmatov','Mirzayev','Xolmatov','Rahimov','Yusupov','Hasanov','Ergashev',
  'Nazarov','Qodirov','Turgunov','Sotvoldiyev','Hamidov','Mamatov','Nishonov','Valiyev','Ortiqov',
]
const FIRST_NAMES_FEMALE_UZ = [
  'Nodira','Dilnoza','Shahnoza','Kamola','Nargiza','Feruza','Malika','Mohira','Zulfiya','Sabohat',
  'Gulnora','Maftuna','Hulkar','Nafisa','Dildora','Barno','Ozoda','Nilufar','Sarvinoz','Lobar',
]
const FIRST_NAMES_RU = [
  'Elena','Natalya','Aleksey','Vladimir','Dmitriy','Sergey','Irina','Olga','Andrey','Mikhail',
  'Tatyana','Yuliya','Pavel','Nikolay','Anna','Ekaterina','Igor','Artem','Oksana','Roman',
]
const LAST_NAMES_RU = [
  'Petrova','Voronov','Smirnova','Ivanov','Kuznetsov','Popov','Sokolova','Morozov','Lebedeva',
  'Novikov','Kozlov','Fedorov','Mikhaylova','Alekseyev','Stepanov',
]

const POSITIONS: Record<string, string[]> = {
  Security:    ['Xavfsizlik Xodimi','Xavfsizlik Boshqaruvchisi','Navbatchi Inspektor','Reys Nazoratchisi','Katta Xavfsizlik Mutaxassisi'],
  Boarding:    ['Posadka Agenti','Darvoza Menejeri','Yo\'lovchi Xizmatchisi','Yo\'lovchilar Kuzatuvchisi','Boarding Inspektori'],
  Baggage:     ['Bagaj Ishchisi','Bagaj Nazoratchisi','Yuk Ko\'taruvchi','Bagaj Skanerlash Xodimi','Katta Bagaj Menejeri'],
  Maintenance: ['Texnik Mutaxassis','Muhandis','HVAC Mutaxassis','Elektrik','Tizim Texniki','Katta Texnik'],
  Admin:       ['HR Menejeri','Operatsiyalar Menejeri','Ma\'muriy Kotib','Moliyaviy Tahlilchi','IT Mutaxassisi'],
}

const AVATAR_COLORS = [
  'bg-indigo-600','bg-emerald-600','bg-violet-600','bg-amber-600','bg-cyan-600',
  'bg-teal-600','bg-blue-600','bg-orange-600','bg-rose-600','bg-green-600',
  'bg-purple-600','bg-sky-600','bg-pink-600','bg-lime-600','bg-fuchsia-600',
  'bg-red-600','bg-indigo-700','bg-emerald-700','bg-violet-700','bg-amber-700',
]

const DEPARTMENTS: Employee['department'][] = ['Security','Boarding','Baggage','Maintenance','Admin']

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function statusFromHR(hr: number): Employee['status'] {
  if (hr >= 110) return 'critical'
  if (hr >= 90)  return 'elevated'
  if (hr <= 65)  return 'resting'
  return 'normal'
}

function generateName(): { name: string; initials: string } {
  const roll = Math.random()
  let first: string, last: string

  if (roll < 0.45) {
    // O'zbek erkak
    first = pickRandom(FIRST_NAMES_UZ)
    last  = pickRandom(LAST_NAMES_UZ)
  } else if (roll < 0.65) {
    // O'zbek ayol
    first = pickRandom(FIRST_NAMES_FEMALE_UZ)
    last  = pickRandom(LAST_NAMES_UZ) + 'a'
  } else {
    // Rus ism
    first = pickRandom(FIRST_NAMES_RU)
    last  = pickRandom(LAST_NAMES_RU)
  }

  return {
    name: `${first} ${last}`,
    initials: `${first[0]}${last[0]}`,
  }
}

// ✨ 200 ta xodim generatsiya qilish
function generateEmployees(): Employee[] {
  const list: Employee[] = []

  for (let i = 0; i < 200; i++) {
    const { name, initials } = generateName()
    const department = DEPARTMENTS[i % DEPARTMENTS.length]
    const position   = pickRandom(POSITIONS[department])
    const hr         = randInt(58, 125)
    const status     = statusFromHR(hr)
    const battery    = randInt(10, 100)
    const spo2       = hr >= 110 ? randInt(91, 95) : randInt(95, 100)
    const stress     = hr >= 110 ? randInt(70, 95) : hr >= 90 ? randInt(45, 75) : randInt(10, 50)

    list.push({
      id:          `E${String(i + 1).padStart(3, '0')}`,
      name,
      initials,
      position,
      department,
      avatarColor:  AVATAR_COLORS[i % AVATAR_COLORS.length],
      hr,
      spo2,
      stress,
      steps:       randInt(1500, 14000),
      calories:    randInt(1200, 3500),
      battery,
      status,
      lastSync:    minutesAgo(randInt(0, 20)),
      fallDetected: i === 6 || i === 11, // bir nechtasida fall detected
      watchOnline:  battery > 5 && Math.random() > 0.04, // 96% onlayn
      hrHistory:    genHRHistory(hr, hr >= 90 ? 14 : 7),
    })
  }

  return list
}

export const employees: Employee[] = generateEmployees()

// ✨ HR trend data (5 xodim uchun)
export const STATUS_PRIORITY: Record<string, number> = { critical: 0, elevated: 1, normal: 2, resting: 3 }

export function generateHRTrendData(empList: Employee[], count = 10): HRDataPoint[] {
  const selected = [...empList]
    .sort((a, b) => (STATUS_PRIORITY[a.status] ?? 4) - (STATUS_PRIORITY[b.status] ?? 4))
    .slice(0, count)
  return Array.from({ length: 30 }, (_, i) => {
    const point: HRDataPoint = { time: `${i}m` }
    selected.forEach((emp) => {
      point[emp.name.split(' ')[0]] = emp.hrHistory[i] ?? emp.hr
    })
    return point
  })
}

// ✨ Bo'limlar statistikasi
export const departmentStats: DepartmentStat[] = [
  { department: 'Security',    avgHR: 95, avgSpo2: 96, healthScore: 72, employeeCount: 45 },
  { department: 'Boarding',    avgHR: 76, avgSpo2: 99, healthScore: 88, employeeCount: 40 },
  { department: 'Baggage',     avgHR: 101, avgSpo2: 95, healthScore: 61, employeeCount: 48 },
  { department: 'Maintenance', avgHR: 87, avgSpo2: 97, healthScore: 79, employeeCount: 38 },
  { department: 'Admin',       avgHR: 78, avgSpo2: 98, healthScore: 85, employeeCount: 29 },
]

// ✨ Status taqsimoti
export const statusDistribution: StatusCount[] = [
  { name: 'Normal',   value: 142, color: '#10b981' },
  { name: 'Elevated', value: 38,  color: '#f59e0b' },
  { name: 'Critical', value: 8,   color: '#ef4444' },
  { name: 'Resting',  value: 12,  color: '#475569' },
]

// ✨ Ogohlantirishlar
export const alerts: AlertItem[] = [
  {
    id: 'A001', employeeId: 'E012', employeeName: 'Otabek Mirzayev',
    type: 'critical_hr', message: 'Yurak urishi kritik darajada: 118 bpm',
    timestamp: minutesAgo(2), severity: 'critical', resolved: false,
  },
  {
    id: 'A002', employeeId: 'E007', employeeName: 'Aleksey Voronov',
    type: 'fall_detected', message: 'B terminalida yiqilish aniqlandi',
    timestamp: minutesAgo(12), severity: 'critical', resolved: false,
  },
  {
    id: 'A003', employeeId: 'E004', employeeName: 'Jamshid Azizov',
    type: 'low_spo2', message: 'Qon kislorodi past: 94% — xavfli darajada',
    timestamp: minutesAgo(8), severity: 'critical', resolved: false,
  },
  {
    id: 'A004', employeeId: 'E001', employeeName: 'Sardor Karimov',
    type: 'high_stress', message: 'Yuqori stress darajasi aniqlandi: 72/100',
    timestamp: minutesAgo(15), severity: 'warning', resolved: false,
  },
  {
    id: 'A005', employeeId: 'E012', employeeName: 'Otabek Mirzayev',
    type: 'low_battery', message: 'Soat batareyasi kritik: 18% — zaryadlash kerak',
    timestamp: minutesAgo(20), severity: 'warning', resolved: false,
  },
  {
    id: 'A006', employeeId: 'E007', employeeName: 'Aleksey Voronov',
    type: 'low_battery', message: 'Soat batareyasi kam: 31%',
    timestamp: minutesAgo(25), severity: 'info', resolved: false,
  },
  {
    id: 'A007', employeeId: 'E010', employeeName: 'Natalya Smirnova',
    type: 'high_stress', message: '2+ soat davomida yuqori stress: 68/100',
    timestamp: minutesAgo(35), severity: 'warning', resolved: true,
  },
  {
    id: 'A008', employeeId: 'E025', employeeName: 'Dilnoza Rahimova',
    type: 'critical_hr', message: 'Yurak urishi 112 bpm — nazorat qiling',
    timestamp: minutesAgo(5), severity: 'critical', resolved: false,
  },
]

// ✨ Live update simulatsiyasi
export function simulateLiveUpdate(empList: Employee[]): Employee[] {
  return empList.map((emp) => {
    const delta    = Math.round((Math.random() - 0.5) * 6)
    const newHR    = Math.max(55, Math.min(130, emp.hr + delta))
    const newStatus = statusFromHR(newHR)
    return {
      ...emp,
      hr:       newHR,
      stress:   Math.max(10, Math.min(99, emp.stress + Math.round((Math.random() - 0.5) * 4))),
      steps:    emp.steps + randInt(0, 60),
      battery:  Math.max(5, emp.battery - (Math.random() > 0.85 ? 1 : 0)),
      status:   newStatus,
      lastSync: new Date().toISOString(),
    }
  })
}

// ✨ Modal uchun 24 soatlik HR ma'lumot
export function generate24hHRData(baseHR: number): { time: string; hr: number }[] {
  const hours = ['00','02','04','06','08','10','12','14','16','18','20','22','23']
  return hours.map((h) => {
    const isNight = parseInt(h) < 6
    const isBusy  = parseInt(h) >= 8 && parseInt(h) <= 18
    const base    = isNight ? 58 : isBusy ? baseHR : baseHR - 10
    return { time: `${h}:00`, hr: Math.round(base + (Math.random() - 0.5) * 12) }
  })
}
