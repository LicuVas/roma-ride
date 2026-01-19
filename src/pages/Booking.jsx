import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import RideMap from '../components/booking/RideMap'
import BookingForm from '../components/booking/BookingForm'
import ServiceSelector from '../components/booking/ServiceSelector'
import { useBooking } from '../context/BookingContext'
import { calculateDistance, calculatePrice } from '../utils/distance'

export default function Booking() {
  const navigate = useNavigate()
  const { state, dispatch } = useBooking()
  const [isSelectingPickup, setIsSelectingPickup] = useState(false)
  const [isSelectingDropoff, setIsSelectingDropoff] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Calculate estimates when locations change
  useEffect(() => {
    if (state.pickup && state.dropoff && state.selectedService) {
      const distance = calculateDistance(state.pickup, state.dropoff)
      const price = calculatePrice(state.selectedService, distance)
      dispatch({ type: 'SET_ESTIMATE', payload: { distance, price } })
    }
  }, [state.pickup, state.dropoff, state.selectedService, dispatch])

  const handleMapClick = useCallback((latlng, type) => {
    const coords = [latlng.lat, latlng.lng]
    const address = `${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}`

    if (type === 'pickup') {
      dispatch({ type: 'SET_PICKUP', payload: { coords, address } })
      setIsSelectingPickup(false)
      if (!state.dropoff) {
        setIsSelectingDropoff(true)
      }
    } else {
      dispatch({ type: 'SET_DROPOFF', payload: { coords, address } })
      setIsSelectingDropoff(false)
    }
  }, [dispatch, state.dropoff])

  const handleSelectPickup = (coords, name) => {
    if (coords && name) {
      dispatch({ type: 'SET_PICKUP', payload: { coords, address: name } })
      setIsSelectingPickup(false)
    } else {
      setIsSelectingPickup(true)
      setIsSelectingDropoff(false)
    }
  }

  const handleSelectDropoff = (coords, name) => {
    if (coords && name) {
      dispatch({ type: 'SET_DROPOFF', payload: { coords, address: name } })
      setIsSelectingDropoff(false)
    } else {
      setIsSelectingDropoff(true)
      setIsSelectingPickup(false)
    }
  }

  const handleServiceSelect = (service) => {
    dispatch({ type: 'SET_SERVICE', payload: service })
  }

  const handleScheduledTimeChange = (time) => {
    dispatch({ type: 'SET_SCHEDULED_TIME', payload: time })
  }

  const handleConfirm = () => {
    dispatch({ type: 'CONFIRM_BOOKING' })
    setShowConfirmation(true)
  }

  const canConfirm = state.pickup && state.dropoff && state.selectedService

  const estimatedDistance = state.pickup && state.dropoff
    ? calculateDistance(state.pickup, state.dropoff)
    : null

  if (showConfirmation) {
    return (
      <div className="booking-page">
        <div className="confirmation-modal">
          <div className="confirmation-content">
            <div className="confirmation-icon">✓</div>
            <h2>Prenotazione Confermata!</h2>
            <p>La tua corsa è stata prenotata con successo.</p>
            <p>Riceverai una conferma via email con tutti i dettagli.</p>
            <div className="confirmation-actions">
              <button className="btn btn-primary" onClick={() => navigate('/le-mie-corse')}>
                Vedi le mie corse
              </button>
              <button className="btn btn-secondary" onClick={() => {
                setShowConfirmation(false)
                dispatch({ type: 'RESET' })
              }}>
                Nuova prenotazione
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-sidebar">
          <h2>Prenota la tua corsa</h2>
          <BookingForm
            pickupAddress={state.pickupAddress}
            dropoffAddress={state.dropoffAddress}
            onSelectPickup={handleSelectPickup}
            onSelectDropoff={handleSelectDropoff}
            isSelectingPickup={isSelectingPickup}
            isSelectingDropoff={isSelectingDropoff}
            scheduledTime={state.scheduledTime}
            onScheduledTimeChange={handleScheduledTimeChange}
            onConfirm={handleConfirm}
            canConfirm={canConfirm}
            estimatedPrice={state.estimatedPrice}
            estimatedDistance={state.estimatedDistance}
          />
          <ServiceSelector
            selectedService={state.selectedService}
            onSelect={handleServiceSelect}
            estimatedDistance={estimatedDistance}
          />
        </div>
        <div className="booking-map">
          <RideMap
            pickup={state.pickup}
            dropoff={state.dropoff}
            onMapClick={handleMapClick}
            isSelectingPickup={isSelectingPickup}
            isSelectingDropoff={isSelectingDropoff}
          />
        </div>
      </div>
    </div>
  )
}
