import { AlertTriangle, Cloud, Users, Activity } from 'lucide-react'
import { alertsList } from '../data/dummyAlerts'
import { stormCells } from '../data/dummyStorms'
import { riskConfig } from '../data/dummyRisk'

function Dashboard() {
  const dangerCount = alertsList.filter((a) => a.level === 'danger').length
  const warningCount = alertsList.filter((a) => a.level === 'warning').length
  const activeStorms = stormCells.length

  const stats = [
    { label: 'Total Alerts', value: alertsList.length, icon: Activity, color: '#FACC15' },
    { label: 'Danger Alerts', value: dangerCount, icon: AlertTriangle, color: '#EF4444' },
    { label: 'Warning Alerts', value: warningCount, icon: AlertTriangle, color: '#F97316' },
    { label: 'Active Storms', value: activeStorms, icon: Cloud, color: '#3B82F6' },
  ]

  return (
    <div className="p-4">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      <p className="text-white font-bold text-lg mb-1 flex items-center gap-2">
        <Users size={20} color="#FACC15" />
        Authority Dashboard
      </p>
      <p className="text-white/60 text-sm mb-4">அதிகாரி கட்டுப்பாட்டு பலகை</p>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="bg-[#141C2F] rounded-xl p-3">
              <Icon size={20} color={stat.color} />
              <p className="text-2xl font-bold mt-2" style={{ color: stat.color }}>
                {stat.value}
              </p>
              <p className="text-white/60 text-xs">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Alerts table */}
      <div className="bg-[#141C2F] rounded-2xl p-4 overflow-x-auto">
        <p className="text-white font-bold mb-3">All Alerts / அனைத்து எச்சரிக்கைகள்</p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-white/50 text-left border-b border-white/10">
              <th className="pb-2 pr-2">Level</th>
              <th className="pb-2 pr-2">Location</th>
              <th className="pb-2 pr-2">Time</th>
              <th className="pb-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {alertsList.map((alert) => {
              const config = riskConfig[alert.level]
              return (
                <tr key={alert.id} className="border-b border-white/5">
                  <td className="py-2 pr-2">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: config.bg, color: config.color }}
                    >
                      {config.label}
                    </span>
                  </td>
                  <td className="py-2 pr-2 text-white">{alert.location}</td>
                  <td className="py-2 pr-2 text-white/70">{alert.time}</td>
                  <td className="py-2 text-white/70">{alert.date}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard