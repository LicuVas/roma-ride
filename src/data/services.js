export const services = [
  {
    id: 'roma-standard',
    name: 'Roma Standard',
    description: 'Trasferimento comodo in città',
    icon: 'car',
    basePrice: 8,
    pricePerKm: 1.5,
    capacity: 4,
    eta: '5-10 min',
  },
  {
    id: 'roma-comfort',
    name: 'Roma Comfort',
    description: 'Veicoli premium per maggiore comfort',
    icon: 'car-front',
    basePrice: 12,
    pricePerKm: 2.2,
    capacity: 4,
    eta: '8-15 min',
  },
  {
    id: 'roma-xl',
    name: 'Roma XL',
    description: 'Per gruppi fino a 6 persone',
    icon: 'bus',
    basePrice: 15,
    pricePerKm: 2.8,
    capacity: 6,
    eta: '10-20 min',
  },
  {
    id: 'roma-airport',
    name: 'Aeroporto',
    description: 'Trasferimenti da/per Fiumicino e Ciampino',
    icon: 'plane',
    basePrice: 35,
    pricePerKm: 1.8,
    capacity: 4,
    eta: '15-25 min',
  },
]

export const popularDestinations = [
  { name: 'Colosseo', coords: [41.8902, 12.4922] },
  { name: 'Fontana di Trevi', coords: [41.9009, 12.4833] },
  { name: 'Vaticano', coords: [41.9029, 12.4534] },
  { name: 'Piazza di Spagna', coords: [41.9058, 12.4823] },
  { name: 'Trastevere', coords: [41.8867, 12.4692] },
  { name: 'Termini', coords: [41.9001, 12.5013] },
  { name: 'Aeroporto Fiumicino', coords: [41.8003, 12.2389] },
  { name: 'Aeroporto Ciampino', coords: [41.7994, 12.5949] },
]

export const ROME_CENTER = [41.9028, 12.4964]
