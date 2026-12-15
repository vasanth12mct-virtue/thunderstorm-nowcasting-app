import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { userLocation, stormCells } from '../data/dummyStorms'
import { riskConfig } from '../data/dummyRisk'

function MapScreen() {
  return (
    <div className="relative">
      <div className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full inline-block m-4 absolute z-[1000]">
        Demo Data / மாதிரி தரவு
      </div>

      <MapContainer
        center={[userLocation.lat, userLocation.lng]}
        zoom={10}
        style={{ height: 'calc(100vh - 128px)', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* User location marker */}
        <CircleMarker
          center={[userLocation.lat, userLocation.lng]}
          radius={8}
          pathOptions={{ color: '#FACC15', fillColor: '#FACC15', fillOpacity: 1 }}
        >
          <Popup>Your location: {userLocation.name}</Popup>
        </CircleMarker>

        {/* Storm cell markers */}
        {stormCells.map((storm) => {
          const config = riskConfig[storm.intensity]
          return (
            <CircleMarker
              key={storm.id}
              center={[storm.lat, storm.lng]}
              radius={14}
              pathOptions={{
                color: config.color,
                fillColor: config.color,
                fillOpacity: 0.5,
                weight: 2,
              }}
            >
              <Popup>
                <b>{storm.name}</b>
                <br />
                Risk: {config.label}
                <br />
                Moving: {storm.movingDirection}
                <br />
                Distance: {storm.distanceKm} km
              </Popup>
            </CircleMarker>
          )
        })}
      </MapContainer>
    </div>
  )
}

export default MapScreen