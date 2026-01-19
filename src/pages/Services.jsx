import { Link } from 'react-router-dom'
import { Car, CarFront, Bus, Plane, Clock, Users, Euro, ArrowRight, Check } from 'lucide-react'
import { services } from '../data/services'

const iconMap = {
  car: Car,
  'car-front': CarFront,
  bus: Bus,
  plane: Plane,
}

const serviceFeatures = {
  'roma-standard': [
    'Veicoli confortevoli e puliti',
    'Autisti professionisti',
    'Aria condizionata',
    'Pagamento in app',
  ],
  'roma-comfort': [
    'Veicoli premium (BMW, Mercedes, Audi)',
    'Acqua e snack a bordo',
    'Caricatore telefono',
    'Wi-Fi gratuito',
    'Autisti multilingue',
  ],
  'roma-xl': [
    'Veicoli spaziosi (Van, SUV)',
    'Ideale per gruppi o bagagli',
    'Seggiolini bambini disponibili',
    'Aria condizionata multi-zona',
  ],
  'roma-airport': [
    'Monitoraggio voli in tempo reale',
    'Attesa gratuita fino a 60 min',
    'Assistenza bagagli',
    'Meet & Greet disponibile',
    'Prezzi fissi garantiti',
  ],
}

export default function Services() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <h1>I Nostri Servizi</h1>
        <p>Scegli il servizio più adatto alle tue esigenze. Qualità e comfort per ogni tipo di viaggio.</p>
      </section>

      <section className="services-grid">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Car
          const features = serviceFeatures[service.id] || []

          return (
            <div key={service.id} className="service-detail-card">
              <div className="service-header">
                <div className="service-icon-large">
                  <Icon size={48} />
                </div>
                <div>
                  <h2>{service.name}</h2>
                  <p className="service-tagline">{service.description}</p>
                </div>
              </div>

              <div className="service-stats">
                <div className="stat-item">
                  <Euro size={20} />
                  <div>
                    <span className="stat-value">{service.basePrice}€</span>
                    <span className="stat-label">Base</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Euro size={20} />
                  <div>
                    <span className="stat-value">{service.pricePerKm}€</span>
                    <span className="stat-label">/km</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Clock size={20} />
                  <div>
                    <span className="stat-value">{service.eta}</span>
                    <span className="stat-label">Arrivo</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Users size={20} />
                  <div>
                    <span className="stat-value">{service.capacity}</span>
                    <span className="stat-label">Posti</span>
                  </div>
                </div>
              </div>

              <div className="service-features">
                <h4>Cosa include:</h4>
                <ul>
                  {features.map((feature, index) => (
                    <li key={index}>
                      <Check size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/prenota" className="btn btn-primary">
                Prenota {service.name} <ArrowRight size={18} />
              </Link>
            </div>
          )
        })}
      </section>

      <section className="services-faq">
        <h2>Domande Frequenti</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Posso annullare una prenotazione?</h4>
            <p>Sì, puoi annullare gratuitamente fino a 5 minuti prima dell'orario previsto.</p>
          </div>
          <div className="faq-item">
            <h4>Come funziona il pagamento?</h4>
            <p>Puoi pagare con carta di credito, PayPal o in contanti direttamente all'autista.</p>
          </div>
          <div className="faq-item">
            <h4>I prezzi sono fissi?</h4>
            <p>I prezzi mostrati sono stime basate sulla distanza. Il prezzo finale può variare leggermente in base al traffico.</p>
          </div>
          <div className="faq-item">
            <h4>Posso prenotare per un'altra persona?</h4>
            <p>Certamente! Basta indicare il nome e numero del passeggero durante la prenotazione.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
