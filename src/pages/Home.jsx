import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, MapPin, Star, Car, Users, CreditCard } from 'lucide-react'

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Muoviti per Roma<br />con stile</h1>
          <p>
            Il servizio di trasporto più affidabile della Città Eterna.
            Prenota in pochi secondi, viaggia in totale comfort.
          </p>
          <div className="hero-buttons">
            <Link to="/prenota" className="btn btn-primary">
              Prenota ora <ArrowRight size={20} />
            </Link>
            <Link to="/servizi" className="btn btn-secondary">
              Scopri i servizi
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-map-preview">
            <img
              src="https://api.mapbox.com/styles/v1/mapbox/light-v11/static/12.4964,41.9028,11,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw"
              alt="Mappa di Roma"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect fill="%23e8e8e8" width="600" height="400"/><text x="300" y="200" text-anchor="middle" fill="%23999">Roma</text></svg>'
              }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Clock size={32} />
            </div>
            <h3>Sempre disponibile</h3>
            <p>Servizio attivo 24 ore su 24, 7 giorni su 7. Ovunque tu sia a Roma.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Shield size={32} />
            </div>
            <h3>Sicurezza garantita</h3>
            <p>Autisti verificati e veicoli controllati per la tua tranquillità.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <CreditCard size={32} />
            </div>
            <h3>Prezzi trasparenti</h3>
            <p>Sai sempre quanto pagherai. Nessuna sorpresa, nessun costo nascosto.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <MapPin size={32} />
            </div>
            <h3>Tutta Roma</h3>
            <p>Dal Colosseo a Fiumicino, ti portiamo ovunque nella Capitale.</p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <h2>Come funziona</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Inserisci la destinazione</h4>
            <p>Scegli punto di partenza e arrivo sulla mappa interattiva</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Scegli il servizio</h4>
            <p>Standard, Comfort, XL o Aeroporto - trova quello giusto per te</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Conferma e parti</h4>
            <p>Prenota subito o programma la tua corsa per dopo</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat">
          <Car size={40} />
          <div className="stat-number">500+</div>
          <div className="stat-label">Autisti attivi</div>
        </div>
        <div className="stat">
          <Users size={40} />
          <div className="stat-number">50K+</div>
          <div className="stat-label">Clienti soddisfatti</div>
        </div>
        <div className="stat">
          <Star size={40} />
          <div className="stat-number">4.9</div>
          <div className="stat-label">Valutazione media</div>
        </div>
        <div className="stat">
          <MapPin size={40} />
          <div className="stat-number">1M+</div>
          <div className="stat-label">Corse completate</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Pronto a partire?</h2>
        <p>La tua prossima destinazione è a un click di distanza</p>
        <Link to="/prenota" className="btn btn-primary btn-large">
          Prenota la tua corsa <ArrowRight size={24} />
        </Link>
      </section>
    </div>
  )
}
