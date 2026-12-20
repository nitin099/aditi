import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Treatments from './components/Treatments'
import Locations from './components/Locations'
import Videos from './components/Videos'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import AppointmentModal from './components/AppointmentModal'
import { CONTACT } from './data'

export default function App() {
  const [booking, setBooking] = useState({ open: false, topic: '' })
  const [treatmentId, setTreatmentId] = useState(null)

  const onBook = (topic = '') => {
    if (CONTACT.appointmentUrl) return window.open(CONTACT.appointmentUrl, '_blank', 'noopener')
    setBooking({ open: true, topic: typeof topic === 'string' ? topic : '' })
  }

  return (
    <>
      <Header onBook={onBook} onOpenTreatment={setTreatmentId} />
      <main>
        <Hero onBook={onBook} />
        <About onBook={onBook} />
        <Treatments onBook={onBook} openId={treatmentId} setOpenId={setTreatmentId} />
        <Locations />
        <Videos />
        <Gallery />
      </main>
      <div className="h-12 bg-white" />
      <Footer onBook={onBook} onOpenTreatment={setTreatmentId} />
      <AppointmentModal
        key={booking.open ? 'open' : 'closed'}
        open={booking.open}
        defaultTopic={booking.topic}
        onClose={() => setBooking({ open: false, topic: '' })}
      />
    </>
  )
}
