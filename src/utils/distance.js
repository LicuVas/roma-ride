// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(coord1, coord2) {
  if (!coord1 || !coord2) return null

  const R = 6371 // Earth's radius in km
  const dLat = toRad(coord2[0] - coord1[0])
  const dLon = toRad(coord2[1] - coord1[1])
  const lat1 = toRad(coord1[0])
  const lat2 = toRad(coord2[0])

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

function toRad(deg) {
  return deg * (Math.PI / 180)
}

// Calculate estimated price based on service and distance
export function calculatePrice(service, distanceKm) {
  if (!service || !distanceKm) return null

  // Add some realistic variation (traffic factor)
  const trafficMultiplier = 1 + Math.random() * 0.2
  const price = service.basePrice + service.pricePerKm * distanceKm * trafficMultiplier

  return Math.round(price * 100) / 100
}

// Format price in EUR
export function formatPrice(price) {
  if (price === null || price === undefined) return '—'
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

// Format distance
export function formatDistance(km) {
  if (km === null || km === undefined) return '—'
  if (km < 1) {
    return `${Math.round(km * 1000)} m`
  }
  return `${km.toFixed(1)} km`
}
