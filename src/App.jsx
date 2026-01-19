import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Booking from './pages/Booking'
import Services from './pages/Services'
import MyRides from './pages/MyRides'
import Contact from './pages/Contact'
import { BookingProvider } from './context/BookingContext'
import './App.css'

function App() {
  return (
    <BookingProvider>
      <BrowserRouter basename="/roma-ride">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="prenota" element={<Booking />} />
            <Route path="servizi" element={<Services />} />
            <Route path="le-mie-corse" element={<MyRides />} />
            <Route path="contatti" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  )
}

export default App
