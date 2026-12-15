import { AlertTriangle, CheckCircle, AlertCircle, Zap } from 'lucide-react'
import { currentRisk, riskConfig } from '../data/dummyRisk'

const riskIcons = {
  safe: CheckCircle,
  watch: AlertCircle,
  warning: AlertTriangle,
  danger: Zap,
}

function Home() {
  const config = riskConfig[currentRisk.level]
  const Icon = riskIcons[currentRisk.level]

  return (
    <div className="p-4">
      {/* Demo data label */}
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      {/* Main risk card */}
      <div
        className="rounded-2xl p-6 border-2"
        style={{ backgroundColor: config.bg, borderColor: config.color }}
      >
        <div className="flex items-center gap-3 mb-3">
          <Icon size={36} color={config.color} />
          <div>
            <p className="text-2xl font-bold" style={{ color: config.color }}>
              {config.label} / {config.tamilLabel}
            </p>
            <p className="text-white/60 text-sm">{currentRisk.location}</p>
          </div>
        </div>

        <p className="text-white text-base mb-1">{currentRisk.message}</p>
        <p className="text-white/80 text-sm">{currentRisk.tamilMessage}</p>
      </div>

      <p className="text-white/40 text-xs mt-4">
        Last updated: {new Date(currentRisk.lastUpdated).toLocaleTimeString('en-IN')}
      </p>
    </div>
  )
}

export default Home