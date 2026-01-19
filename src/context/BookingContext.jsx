import { createContext, useContext, useReducer, useEffect } from 'react'

const BookingContext = createContext()

const initialState = {
  pickup: null,
  dropoff: null,
  pickupAddress: '',
  dropoffAddress: '',
  selectedService: null,
  scheduledTime: null,
  bookings: [],
  estimatedPrice: null,
  estimatedDistance: null,
}

function bookingReducer(state, action) {
  switch (action.type) {
    case 'SET_PICKUP':
      return { ...state, pickup: action.payload.coords, pickupAddress: action.payload.address }
    case 'SET_DROPOFF':
      return { ...state, dropoff: action.payload.coords, dropoffAddress: action.payload.address }
    case 'SET_SERVICE':
      return { ...state, selectedService: action.payload }
    case 'SET_SCHEDULED_TIME':
      return { ...state, scheduledTime: action.payload }
    case 'SET_ESTIMATE':
      return { ...state, estimatedPrice: action.payload.price, estimatedDistance: action.payload.distance }
    case 'CONFIRM_BOOKING':
      const newBooking = {
        id: Date.now().toString(),
        pickup: state.pickup,
        dropoff: state.dropoff,
        pickupAddress: state.pickupAddress,
        dropoffAddress: state.dropoffAddress,
        service: state.selectedService,
        scheduledTime: state.scheduledTime,
        price: state.estimatedPrice,
        distance: state.estimatedDistance,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }
      return {
        ...initialState,
        bookings: [...state.bookings, newBooking],
      }
    case 'CANCEL_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(b =>
          b.id === action.payload ? { ...b, status: 'cancelled' } : b
        ),
      }
    case 'LOAD_BOOKINGS':
      return { ...state, bookings: action.payload }
    case 'RESET':
      return { ...initialState, bookings: state.bookings }
    default:
      return state
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState)

  // Load bookings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('roma-ride-bookings')
    if (saved) {
      dispatch({ type: 'LOAD_BOOKINGS', payload: JSON.parse(saved) })
    }
  }, [])

  // Save bookings to localStorage
  useEffect(() => {
    localStorage.setItem('roma-ride-bookings', JSON.stringify(state.bookings))
  }, [state.bookings])

  return (
    <BookingContext.Provider value={{ state, dispatch }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}
