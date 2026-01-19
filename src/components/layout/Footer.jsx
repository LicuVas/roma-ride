import { Car, Phone, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <Car size={28} />
            <span>Roma Ride</span>
          </div>
          <p>Il tuo servizio di trasporto nella Città Eterna.</p>
        </div>

        <div className="footer-section">
          <h4>Link Utili</h4>
          <Link to="/servizi">I Nostri Servizi</Link>
          <Link to="/prenota">Prenota Ora</Link>
          <Link to="/le-mie-corse">Le Mie Corse</Link>
          <Link to="/contatti">Contattaci</Link>
        </div>

        <div className="footer-section">
          <h4>Contatti</h4>
          <div className="contact-item">
            <Phone size={16} />
            <span>+39 06 1234 5678</span>
          </div>
          <div className="contact-item">
            <Mail size={16} />
            <span>info@romaride.it</span>
          </div>
          <div className="contact-item">
            <MapPin size={16} />
            <span>Via del Corso, 1 - Roma</span>
          </div>
        </div>

        <div className="footer-section">
          <h4>Orari</h4>
          <p>Servizio disponibile 24/7</p>
          <p>Assistenza clienti: 8:00 - 22:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Roma Ride. Tutti i diritti riservati.</p>
      </div>
    </footer>
  )
}
