import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { hourlyForecast, whyThisWarning } from '../data/dummyForecast'

function Forecast() {
  return (
    <div className="p-4">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      <div className="bg-[#141C2F] rounded-2xl p-4 mb-4">
        <p className="text-white font-bold mb-1">Lightning Risk — Next 12 Hours</p>
        <p className="text-white/60 text-sm mb-3">அடுத்த 12 மணி நேர ஆபத்து</p>

        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={hourlyForecast}>
            <defs>
              <linearGradient id="riskColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FACC15" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#FACC15" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
            <XAxis dataKey="hour" stroke="#ffffff60" fontSize={11} />
            <YAxis stroke="#ffffff60" fontSize={11} unit="%" />
            <Tooltip
              contentStyle={{ backgroundColor: '#0B1220', border: '1px solid #ffffff20' }}
              labelStyle={{ color: '#fff' }}
            />
            <Area
              type="monotone"
              dataKey="risk"
              stroke="#FACC15"
              fill="url(#riskColor)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-[#141C2F] rounded-2xl p-4">
        <p className="text-[#FACC15] font-bold mb-1">{whyThisWarning.title}</p>
        <p className="text-white/70 text-sm mb-3">{whyThisWarning.tamilTitle}</p>

        <div className="flex flex-col gap-3">
          {whyThisWarning.reasons.map((reason, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-[#FACC15] font-bold">{i + 1}.</span>
              <div>
                <p className="text-white text-sm">{reason.text}</p>
                <p className="text-white/60 text-xs mt-0.5">{reason.tamilText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Forecast