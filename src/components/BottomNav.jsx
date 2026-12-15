import { NavLink } from 'react-router-dom'
import { Home, Map, Bell, LineChart, ShieldAlert, Settings } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/map', icon: Map, label: 'Map' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
  { to: '/forecast', icon: LineChart, label: 'Forecast' },
  { to: '/safety', icon: ShieldAlert, label: 'Safety' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#141C2F] border-t border-white/10 flex justify-around py-2">
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-2 py-1 text-xs ${
              isActive ? 'text-[#FACC15]' : 'text-white/50'
            }`
          }
        >
          <Icon size={20} />
          <span>{label}</span>
        </NavLink>
      ))}
    </div>
  )
}

export default BottomNav