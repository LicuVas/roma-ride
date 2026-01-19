import { useState } from 'react'
import { MapPin, Navigation, Calendar, Clock, Check } from 'lucide-react'
import { popularDestinations } from '../../data/services'
import { format } from 'date-fns'
import { it } from 'date-fns/locale'

export default function BookingForm({
  pickupAddress,
  dropoffAddress,
  onSelectPickup,
  onSelectDropoff,
  isSelectingPickup,
  isSelectingDropoff,
  scheduledTime,
  onScheduledTimeChange,
  onConfirm,
  canConfirm,
  estimatedPrice,
  estimatedDistance,
}) {
  const [showScheduler, setShowScheduler] = useState(false)
  const [scheduleDate, setScheduleDate] = useState('')
  const [scheduleTime, setScheduleTime] = useState('')

  const handleQuickSelect = (destination, type) => {
    if (type === 'pickup') {
      onSelectPickup(destination.coords, destination.name)
    } else {
      onSelectDropoff(destination.coords, destination.name)
    }
  }

  const handleScheduleConfirm = () => {
    if (scheduleDate && scheduleTime) {
      const dateTime = new Date(`${scheduleDate}T${scheduleTime}`)
      onScheduledTimeChange(dateTime)
      setShowScheduler(false)
    }
  }

  return (
    <div className="booking-form">
      <div className="location-inputs">
        <div className={`location-input ${isSelectingPickup ? 'selecting' : ''}`}>
          <div className="input-icon pickup">
            <MapPin size={20} />
          </div>
          <div className="input-content">
            <label>Da dove parti?</label>
            <input
              type="text"
              value={pickupAddress}
              placeholder="Seleziona sulla mappa o scegli"
              readOnly
              onClick={onSelectPickup}
            />
          </div>
        </div>

        <div className={`location-input ${isSelectingDropoff ? 'selecting' : ''}`}>
          <div className="input-icon dropoff">
            <Navigation size={20} />
          </div>
          <div className="input-content">
            <label>Dove vai?</label>
            <input
              type="text"
              value={dropoffAddress}
              placeholder="Seleziona sulla mappa o scegli"
              readOnly
              onClick={onSelectDropoff}
            />
          </div>
        </div>
      </div>

      <div className="quick-destinations">
        <h4>Destinazioni popolari</h4>
        <div className="destination-chips">
          {popularDestinations.slice(0, 6).map((dest) => (
            <button
              key={dest.name}
              className="chip"
              onClick={() => handleQuickSelect(dest, isSelectingPickup ? 'pickup' : 'dropoff')}
            >
              {dest.name}
            </button>
          ))}
        </div>
      </div>

      <div className="schedule-section">
        {!showScheduler ? (
          <button className="schedule-btn" onClick={() => setShowScheduler(true)}>
            <Calendar size={18} />
            {scheduledTime
              ? format(scheduledTime, "EEEE d MMMM, HH:mm", { locale: it })
              : 'Prenota per dopo'}
          </button>
        ) : (
          <div className="schedule-picker">
            <input
              type="date"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              min={format(new Date(), 'yyyy-MM-dd')}
            />
            <input
              type="time"
              value={scheduleTime}
              onChange={(e) => setScheduleTime(e.target.value)}
            />
            <button className="btn-small" onClick={handleScheduleConfirm}>
              Conferma
            </button>
            <button className="btn-small btn-secondary" onClick={() => setShowScheduler(false)}>
              Annulla
            </button>
          </div>
        )}
      </div>

      {estimatedDistance && estimatedPrice && (
        <div className="estimate-summary">
          <div className="estimate-item">
            <span>Distanza stimata</span>
            <strong>{estimatedDistance.toFixed(1)} km</strong>
          </div>
          <div className="estimate-item">
            <span>Prezzo stimato</span>
            <strong className="price">{estimatedPrice.toFixed(2)} €</strong>
          </div>
        </div>
      )}

      <button
        className={`confirm-btn ${canConfirm ? 'active' : ''}`}
        disabled={!canConfirm}
        onClick={onConfirm}
      >
        <Check size={20} />
        Conferma Prenotazione
      </button>
    </div>
  )
}
