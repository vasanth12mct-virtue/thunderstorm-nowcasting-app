import { Moon, Sun, Languages, Info, LayoutDashboard } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

function Settings() {
  const { isDark, toggleTheme } = useTheme()
  const { language, setLanguage } = useLanguage()

  return (
    <div className="p-4">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      <div className="bg-[#141C2F] rounded-2xl p-4 mb-4">
        <p className="text-white font-bold mb-3">Appearance / தோற்றம்</p>
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between w-full bg-white/5 rounded-xl p-3"
        >
          <div className="flex items-center gap-2">
            {isDark ? (
              <Moon size={18} color="#FACC15" />
            ) : (
              <Sun size={18} color="#FACC15" />
            )}
            <span className="text-white text-sm">
              {isDark ? 'Dark Mode / இருண்ட பயன்முறை' : 'Light Mode / வெளிச்ச பயன்முறை'}
            </span>
          </div>
          <div
            className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
              isDark ? 'bg-[#FACC15] justify-end' : 'bg-white/20 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-[#0B1220]" />
          </div>
        </button>
      </div>

      <div className="bg-[#141C2F] rounded-2xl p-4 mb-4">
        <p className="text-white font-bold mb-3 flex items-center gap-2">
          <Languages size={18} color="#FACC15" />
          Language / மொழி
        </p>
        <div className="flex gap-2">
          {[
            { key: 'ta', label: 'தமிழ்' },
            { key: 'en', label: 'English' },
            { key: 'both', label: 'Both / இரண்டும்' },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setLanguage(opt.key)}
              className={`flex-1 py-2 rounded-xl text-sm border ${
                language === opt.key
                  ? 'bg-[#FACC15] text-black border-[#FACC15] font-semibold'
                  : 'bg-transparent text-white/70 border-white/20'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#141C2F] rounded-2xl p-4">
        <p className="text-white font-bold mb-2 flex items-center gap-2">
          <Info size={18} color="#FACC15" />
          About / பற்றி
        </p>
        <p className="text-white/70 text-sm">
          Thunderstorm & Lightning Nowcasting App — Version 1.0 (Demo)
        </p>
        <p className="text-white/50 text-xs mt-1">
          Built for Smart India Hackathon — SIH26072
        </p>
      </div>

      <a
        href="/dashboard"
        className="flex items-center gap-2 bg-[#141C2F] rounded-2xl p-4 mt-4"
      >
        <LayoutDashboard size={18} color="#FACC15" />
        <span className="text-white text-sm">
          Authority Dashboard / அதிகாரி பலகை
        </span>
      </a>
    </div>
  )
}

export default Settings