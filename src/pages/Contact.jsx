import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, HelpCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contattaci</h1>
        <p>Siamo qui per aiutarti. Contattaci per qualsiasi domanda o richiesta.</p>
      </section>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Informazioni di Contatto</h2>

          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">
                <Phone size={24} />
              </div>
              <div className="info-content">
                <h4>Telefono</h4>
                <p>+39 06 1234 5678</p>
                <span>Disponibile 24/7</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Mail size={24} />
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <p>info@romaride.it</p>
                <span>Risposta entro 24h</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <MapPin size={24} />
              </div>
              <div className="info-content">
                <h4>Sede</h4>
                <p>Via del Corso, 1</p>
                <span>00186 Roma, Italia</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Clock size={24} />
              </div>
              <div className="info-content">
                <h4>Orari Assistenza</h4>
                <p>8:00 - 22:00</p>
                <span>Lun - Dom</span>
              </div>
            </div>
          </div>

          <div className="quick-help">
            <h3>Assistenza Rapida</h3>
            <div className="help-buttons">
              <button className="help-btn">
                <MessageCircle size={20} />
                Chat Live
              </button>
              <button className="help-btn">
                <HelpCircle size={20} />
                FAQ
              </button>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Inviaci un Messaggio</h2>

          {submitted && (
            <div className="success-message">
              Messaggio inviato con successo! Ti risponderemo al più presto.
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Il tuo nome"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="la.tua@email.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Oggetto</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Seleziona un argomento</option>
                <option value="info">Informazioni generali</option>
                <option value="booking">Prenotazioni</option>
                <option value="complaint">Reclamo</option>
                <option value="partnership">Partnership</option>
                <option value="other">Altro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Messaggio</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Scrivi il tuo messaggio..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              <Send size={18} />
              Invia Messaggio
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
