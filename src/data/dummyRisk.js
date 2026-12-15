export const currentRisk = {
  level: "watch", // one of: safe, watch, warning, danger
  location: "Chennai, Tamil Nadu",
  message: "Thunderstorm likely in next 2-3 hours",
  tamilMessage: "அடுத்த 2-3 மணி நேரத்தில் இடியுடன் கூடிய மழை வாய்ப்பு உள்ளது",
  lastUpdated: new Date().toISOString(),
}

export const riskConfig = {
  safe: {
    color: "#22C55E",
    bg: "#14291C",
    label: "Safe",
    tamilLabel: "பாதுகாப்பானது",
  },
  watch: {
    color: "#EAB308",
    bg: "#2B2714",
    label: "Watch",
    tamilLabel: "கவனம்",
  },
  warning: {
    color: "#F97316",
    bg: "#2B1F14",
    label: "Warning",
    tamilLabel: "எச்சரிக்கை",
  },
  danger: {
    color: "#EF4444",
    bg: "#2B1414",
    label: "Danger",
    tamilLabel: "ஆபத்து",
  },
}