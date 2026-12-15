function TopBar() {
  const now = new Date()
  const timeString = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="bg-[#141C2F] px-4 py-3 flex items-center justify-between border-b border-white/10">
      <h1 className="text-[#FACC15] font-bold text-lg">⚡ Thunder Nowcast</h1>
      <span className="text-white/60 text-xs">Updated: {timeString}</span>
    </div>
  )
}

export default TopBar