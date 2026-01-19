import { Link } from 'react-router-dom'
import { MapPin, Navigation, Calendar, Clock, Euro, X, Car, ArrowRight } from 'lucide-react'
import { useBooking } from '../context/BookingContext'
import { format } from 'date-fns'
import { it } from 'date-fns/locale'

export default function MyRides() {
  const { state, dispatch } = useBooking()
  const bookings = state.bookings

  const handleCancel = (id) => {
    if (window.confirm('Sei sicuro di voler annullare questa prenotazione?')) {
      dispatch({ type: 'CANCEL_BOOKING', payload: id })
    }
  }

  const activeBookings = bookings.filter(b => b.status === 'confirmed')
  const pastBookings = bookings.filter(b => b.status === 'cancelled' || b.status === 'completed')

  if (bookings.length === 0) {
    return (
      <div className="my-rides-page">
        <div className="empty-state">
          <Car size={64} />
          <h2>Nessuna corsa prenotata</h2>
          <p>Non hai ancora effettuato prenotazioni. Inizia subito!</p>
          <Link to="/prenota" className="btn btn-primary">
            Prenota ora <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="my-rides-page">
      <h1>Le Mie Corse</h1>

      {activeBookings.length > 0 && (
        <section className="rides-section">
          <h2>Corse Attive</h2>
          <div className="rides-list">
            {activeBookings.map((booking) => (
              <div key={booking.id} className="ride-card active">
                <div className="ride-header">
                  <div className="ride-service">
                    <Car size={24} />
                    <span>{booking.service?.name || 'Roma Standard'}</span>
                  </div>
                  <div className={`ride-status ${booking.status}`}>
                    {booking.status === 'confirmed' ? 'Confermata' : booking.status}
                  </div>
                </div>

                <div className="ride-route">
                  <div className="route-point">
                    <MapPin size={18} className="pickup-icon" />
                    <span>{booking.pickupAddress}</span>
                  </div>
                  <div className="route-line"></div>
                  <div className="route-point">
                    <Navigation size={18} className="dropoff-icon" />
                    <span>{booking.dropoffAddress}</span>
                  </div>
                </div>

                <div className="ride-details">
                  <div className="detail">
                    <Calendar size={16} />
                    <span>
                      {booking.scheduledTime
                        ? format(new Date(booking.scheduledTime), "EEEE d MMMM, HH:mm", { locale: it })
                        : format(new Date(booking.createdAt), "EEEE d MMMM, HH:mm", { locale: it })}
                    </span>
                  </div>
                  <div className="detail">
                    <Euro size={16} />
                    <span>{booking.price?.toFixed(2) || '—'} €</span>
                  </div>
                </div>

                <div className="ride-actions">
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => handleCancel(booking.id)}
                  >
                    <X size={16} />
                    Annulla
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {pastBookings.length > 0 && (
        <section className="rides-section">
          <h2>Storico</h2>
          <div className="rides-list">
            {pastBookings.map((booking) => (
              <div key={booking.id} className={`ride-card ${booking.status}`}>
                <div className="ride-header">
                  <div className="ride-service">
                    <Car size={24} />
                    <span>{booking.service?.name || 'Roma Standard'}</span>
                  </div>
                  <div className={`ride-status ${booking.status}`}>
                    {booking.status === 'cancelled' ? 'Annullata' : 'Completata'}
                  </div>
                </div>

                <div className="ride-route">
                  <div className="route-point">
                    <MapPin size={18} className="pickup-icon" />
                    <span>{booking.pickupAddress}</span>
                  </div>
                  <div className="route-line"></div>
                  <div className="route-point">
                    <Navigation size={18} className="dropoff-icon" />
                    <span>{booking.dropoffAddress}</span>
                  </div>
                </div>

                <div className="ride-details">
                  <div className="detail">
                    <Calendar size={16} />
                    <span>{format(new Date(booking.createdAt), "d MMMM yyyy", { locale: it })}</span>
                  </div>
                  <div className="detail">
                    <Euro size={16} />
                    <span>{booking.price?.toFixed(2) || '—'} €</span>
                  </div>
                </div>

                {booking.status !== 'cancelled' && (
                  <div className="ride-actions">
                    <Link to="/prenota" className="btn btn-secondary btn-small">
                      Prenota di nuovo
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
