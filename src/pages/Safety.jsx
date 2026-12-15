import { Check, X, Phone } from 'lucide-react'

const doList = [
  { en: "Go indoors immediately when you hear thunder.", ta: "இடி சத்தம் கேட்டவுடன் உடனடியாக உள்ளே செல்லவும்." },
  { en: "Unplug electrical appliances.", ta: "மின் சாதனங்களைப் பிளக் அவுட் செய்யவும்." },
  { en: "Stay away from windows and doors.", ta: "ஜன்னல்கள் மற்றும் கதவுகளிலிருந்து விலகி இருக்கவும்." },
  { en: "If outdoors, crouch low, feet together, away from tall objects.", ta: "வெளியே இருந்தால், உயரமான பொருட்களிலிருந்து விலகி, கால்களை சேர்த்து குனிந்திருக்கவும்." },
]

const dontList = [
  { en: "Don't stand under a tree.", ta: "மரத்தடியில் நிற்க வேண்டாம்." },
  { en: "Don't use a wired phone or electrical equipment.", ta: "வயர் தொலைபேசி அல்லது மின் சாதனங்களை பயன்படுத்த வேண்டாம்." },
  { en: "Don't go near water bodies or metal objects.", ta: "நீர் நிலைகள் அல்லது உலோகப் பொருட்கள் அருகில் செல்ல வேண்டாம்." },
  { en: "Don't continue outdoor sports or activities.", ta: "வெளியில் விளையாட்டு அல்லது செயல்பாடுகளைத் தொடர வேண்டாம்." },
]

const emergencyNumbers = [
  { label: "National Emergency", tamilLabel: "தேசிய அவசரநிலை", number: "112" },
  { label: "Disaster Management", tamilLabel: "பேரிடர் மேலாண்மை", number: "108" },
  { label: "Fire Service", tamilLabel: "தீயணைப்பு சேவை", number: "101" },
]

function Safety() {
  return (
    <div className="p-4">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block mb-4">
        Demo Data / மாதிரி தரவு
      </div>

      {/* Do's */}
      <div className="bg-[#14291C] border border-[#22C55E] rounded-2xl p-4 mb-4">
        <p className="text-[#22C55E] font-bold mb-3">Do's / செய்ய வேண்டியவை</p>
        <div className="flex flex-col gap-3">
          {doList.map((item, i) => (
            <div key={i} className="flex gap-2">
              <Check size={18} color="#22C55E" className="mt-0.5 shrink-0" />
              <div>
                <p className="text-white text-sm">{item.en}</p>
                <p className="text-white/60 text-xs mt-0.5">{item.ta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Don'ts */}
      <div className="bg-[#2B1414] border border-[#EF4444] rounded-2xl p-4 mb-4">
        <p className="text-[#EF4444] font-bold mb-3">Don'ts / செய்யக் கூடாதவை</p>
        <div className="flex flex-col gap-3">
          {dontList.map((item, i) => (
            <div key={i} className="flex gap-2">
              <X size={18} color="#EF4444" className="mt-0.5 shrink-0" />
              <div>
                <p className="text-white text-sm">{item.en}</p>
                <p className="text-white/60 text-xs mt-0.5">{item.ta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency numbers */}
      <div className="bg-[#141C2F] rounded-2xl p-4">
        <p className="text-[#FACC15] font-bold mb-3">
          Emergency Numbers / அவசர எண்கள்
        </p>
        <div className="flex flex-col gap-3">
          {emergencyNumbers.map((item, i) => (
            <a
              key={i}
              href={`tel:${item.number}`}
              className="flex items-center justify-between bg-white/5 rounded-xl p-3"
            >
              <div className="flex items-center gap-2">
                <Phone size={18} color="#FACC15" />
                <div>
                  <p className="text-white text-sm">{item.label}</p>
                  <p className="text-white/60 text-xs">{item.tamilLabel}</p>
                </div>
              </div>
              <span className="text-[#FACC15] font-bold text-lg">{item.number}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Safety