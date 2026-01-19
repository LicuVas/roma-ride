import { Car, CarFront, Bus, Plane, Clock, Users } from 'lucide-react'
import { services } from '../../data/services'
import { formatPrice } from '../../utils/distance'

const iconMap = {
  car: Car,
  'car-front': CarFront,
  bus: Bus,
  plane: Plane,
}

export default function ServiceSelector({ selectedService, onSelect, estimatedDistance }) {
  return (
    <div className="service-selector">
      <h3>Scegli il tuo servizio</h3>
      <div className="service-list">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Car
          const estimatedPrice = estimatedDistance
            ? service.basePrice + service.pricePerKm * estimatedDistance
            : null

          return (
            <div
              key={service.id}
              className={`service-card ${selectedService?.id === service.id ? 'selected' : ''}`}
              onClick={() => onSelect(service)}
            >
              <div className="service-icon">
                <Icon size={32} />
              </div>
              <div className="service-info">
                <h4>{service.name}</h4>
                <p>{service.description}</p>
                <div className="service-details">
                  <span className="detail">
                    <Clock size={14} />
                    {service.eta}
                  </span>
                  <span className="detail">
                    <Users size={14} />
                    Max {service.capacity}
                  </span>
                </div>
              </div>
              <div className="service-price">
                {estimatedPrice ? formatPrice(estimatedPrice) : `Da ${formatPrice(service.basePrice)}`}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
