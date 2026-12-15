import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import MapScreen from './pages/MapScreen'
import Alerts from './pages/Alerts'
import Forecast from './pages/Forecast'
import Safety from './pages/Safety'
import Settings from './pages/Settings'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-[#0B1220] flex flex-col">
            <TopBar />
            <div className="flex-1 pb-16">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/map" element={<MapScreen />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/forecast" element={<Forecast />} />
                <Route path="/safety" element={<Safety />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </div>
            <BottomNav />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App