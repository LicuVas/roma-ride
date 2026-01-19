import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { ROME_CENTER } from '../../data/services'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Custom icons
const pickupIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const dropoffIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

function MapClickHandler({ onMapClick, isSelectingPickup, isSelectingDropoff }) {
  useMapEvents({
    click(e) {
      if (isSelectingPickup || isSelectingDropoff) {
        onMapClick(e.latlng, isSelectingPickup ? 'pickup' : 'dropoff')
      }
    },
  })
  return null
}

function InvalidateSize() {
  const map = useMap()

  useEffect(() => {
    // Fix for tiles not loading correctly on initial render
    const timer = setTimeout(() => {
      map.invalidateSize()
    }, 100)

    const handleResize = () => map.invalidateSize()
    window.addEventListener('resize', handleResize)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [map])

  return null
}

function FitBounds({ pickup, dropoff }) {
  const map = useMap()

  useEffect(() => {
    if (pickup && dropoff) {
      const bounds = L.latLngBounds([pickup, dropoff])
      map.fitBounds(bounds, { padding: [50, 50] })
    } else if (pickup) {
      map.setView(pickup, 14)
    } else if (dropoff) {
      map.setView(dropoff, 14)
    }
  }, [pickup, dropoff, map])

  return null
}

export default function RideMap({
  pickup,
  dropoff,
  onMapClick,
  isSelectingPickup,
  isSelectingDropoff,
}) {
  return (
    <div className="map-container">
      <MapContainer
        center={ROME_CENTER}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <InvalidateSize />

        <MapClickHandler
          onMapClick={onMapClick}
          isSelectingPickup={isSelectingPickup}
          isSelectingDropoff={isSelectingDropoff}
        />

        <FitBounds pickup={pickup} dropoff={dropoff} />

        {pickup && (
          <Marker position={pickup} icon={pickupIcon}>
            <Popup>Punto di partenza</Popup>
          </Marker>
        )}

        {dropoff && (
          <Marker position={dropoff} icon={dropoffIcon}>
            <Popup>Destinazione</Popup>
          </Marker>
        )}
      </MapContainer>

      {(isSelectingPickup || isSelectingDropoff) && (
        <div className="map-instruction">
          Clicca sulla mappa per selezionare {isSelectingPickup ? 'il punto di partenza' : 'la destinazione'}
        </div>
      )}
    </div>
  )
}
