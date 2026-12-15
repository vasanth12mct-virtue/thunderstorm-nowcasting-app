import { useState } from 'react'
import { AlertTriangle, CheckCircle, AlertCircle, Zap } from 'lucide-react'
import { alertsList } from '../data/dummyAlerts'
import { riskConfig } from '../data/dummyRisk'

const riskIcons = {
  safe: CheckCircle,
  watch: AlertCircle,
  warning: AlertTriangle,
  danger: Zap,
}

const filters = [
  { key: 'all', label: 'All', tamilLabel: 'அனைத்தும்' },
  { key: 'watch', label: 'Watch', tamilLabel: 'கவனம்' },
  { key: 'warning', label: 'Warning', tamilLabel: 'எச்சரிக்கை' },
  { key: 'danger', label: 'Danger', tamilLabel: 'ஆபத்து' },
]

function Alerts() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredAlerts =
    activeFilter === 'all'
      ? alertsList
      : alertsList.filter((a) => a.level === activeFilter)

  return (
    <div className="p-4">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap border ${
              activeFilter === f.key
                ? 'bg-[#FACC15] text-black border-[#FACC15] font-semibold'
                : 'bg-transparent text-white/70 border-white/20'
            }`}
          >
            {f.label} / {f.tamilLabel}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filteredAlerts.length === 0 && (
          <p className="text-white/50 text-sm">No alerts in this category.</p>
        )}

        {filteredAlerts.map((alert) => {
          const config = riskConfig[alert.level]
          const Icon = riskIcons[alert.level]
          return (
            <div
              key={alert.id}
              className="rounded-xl p-4 border"
              style={{ backgroundColor: config.bg, borderColor: config.color }}
            >
              <div className="flex items-start gap-3">
                <Icon size={24} color={config.color} className="mt-1 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold" style={{ color: config.color }}>
                      {alert.title}
                    </p>
                    <span className="text-white/40 text-xs whitespace-nowrap">
                      {alert.time}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm">{alert.tamilTitle}</p>
                  <p className="text-white/60 text-xs mt-1">
                    {alert.location} · {alert.date}
                  </p>
                  <p className="text-white text-sm mt-2">{alert.message}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Alerts