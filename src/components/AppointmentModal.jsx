import { useState } from 'react'
import { CalendarCheck, Send, Phone, CheckCircle2 } from 'lucide-react'
import Modal from './Modal'
import { CONTACT, CITIES } from '../data'

const today = () => new Date().toISOString().split('T')[0]

export default function AppointmentModal({ open, onClose, defaultTopic = '' }) {
  const [form, setForm] = useState({ name: '', phone: '', city: 'Raipur', date: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const close = () => {
    setSent(false)
    onClose()
  }

  const submit = (e) => {
    e.preventDefault()
    const lines = [
      'Hello Dr. Aditi Deewan, I would like to book an appointment.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Preferred city: ${form.city}`,
      form.date && `Preferred date: ${form.date}`,
      defaultTopic && `Regarding: ${defaultTopic}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <Modal open={open} onClose={close} label="Book an appointment">
      <div className="bg-gradient-to-br from-navy to-navy-700 px-7 pb-6 pt-7 text-white">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-white/10 p-3"><CalendarCheck className="h-6 w-6 text-gold" /></span>
          <div>
            <h3 className="text-xl font-bold text-white">Book an Appointment</h3>
            <p className="text-sm text-white/70">with Dr. Aditi Deewan{defaultTopic ? ` · ${defaultTopic}` : ''}</p>
          </div>
        </div>
      </div>

      {sent ? (
        <div className="px-7 py-10 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-teal" />
          <h4 className="mt-4 text-lg font-bold">Almost done!</h4>
          <p className="mt-2 text-sm">
            WhatsApp has opened with your details — just press <b>Send</b>. If it didn’t open, please call us directly.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={CONTACT.phoneHref} className="btn-primary"><Phone className="h-4 w-4" /> Call {CONTACT.phone}</a>
            <button onClick={close} className="btn-outline">Close</button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 px-7 py-6 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy">Patient Name *</span>
            <input required className="field" value={form.name} onChange={set('name')} placeholder="Full name" />
          </label>
          <label>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy">Phone *</span>
            <input required type="tel" pattern="[0-9+\s\-]{10,15}" className="field" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
          </label>
          <label>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy">Preferred City *</span>
            <select className="field" value={form.city} onChange={set('city')}>
              {CITIES.map((c) => <option key={c.city}>{c.city}</option>)}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy">Preferred Date</span>
            <input type="date" min={today()} className="field" value={form.date} onChange={set('date')} />
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy">Message</span>
            <textarea rows={3} className="field resize-none" value={form.message} onChange={set('message')} placeholder="Briefly describe your concern (optional)" />
          </label>
          <button type="submit" className="btn-primary sm:col-span-2"><Send className="h-4 w-4" /> Send Request</button>
          <p className="text-center text-xs text-slate-400 sm:col-span-2">
            Your request is sent via WhatsApp to {CONTACT.phone}. For emergencies, please visit the nearest hospital.
          </p>
        </form>
      )}
    </Modal>
  )
}
