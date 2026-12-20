import { MapPin, Phone, Mail, CalendarCheck, ArrowUp } from 'lucide-react'
import logo from '../assets/logo.png'
import { CONTACT, CITIES, SOCIAL, TREATMENTS } from '../data'
import { YoutubeIcon, LinkedinIcon, InstagramIcon } from './BrandIcons'

const QUICK = [
  ['Home', '#home'],
  ['Meet Your Doctor', '#about'],
  ['Treatments & Services', '#treatments'],
  ['Consultation Locations', '#locations'],
  ['Videos', '#videos'],
  ['Gallery', '#gallery'],
]

export default function Footer({ onBook, onOpenTreatment }) {
  const specialties = TREATMENTS.filter((t) => t.id !== 'thoracic-oncology')
  return (
    <footer id="contact" className="relative bg-navy text-white/70">
      {/* CTA strip */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative -top-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-teal to-teal-dark p-8 shadow-2xl shadow-navy/30 md:flex-row md:p-10">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Take the first step towards recovery.</h2>
            <p className="mt-2 text-white/85">Book a consultation in Raipur, Jagdalpur or Dhamtari.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => onBook()} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy transition hover:bg-gold hover:text-white">
              <CalendarCheck className="h-4 w-4" /> MAKE APPOINTMENT
            </button>
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-6 py-2.5 text-sm font-bold text-white transition hover:border-white">
              <Phone className="h-4 w-4" /> {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-4 sm:px-6 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="w-fit rounded-2xl bg-white p-3">
            <img src={logo} alt="Dr. Deewan Cancer Clinic" className="h-20 w-auto" loading="lazy" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Dr. Deewan Cancer Clinic is dedicated to individualised, evidence-based surgical cancer care — delivered with clear
            communication and compassion, close to home across Chhattisgarh.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              [SOCIAL.youtube, YoutubeIcon, 'YouTube'],
              [SOCIAL.linkedin, LinkedinIcon, 'LinkedIn'],
              [SOCIAL.instagram, InstagramIcon, 'Instagram'],
            ].map(([href, Icon, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Quick Links</h3>
          <div className="mt-2 h-0.5 w-8 bg-gold" />
          <ul className="mt-5 grid gap-3 text-sm">
            {QUICK.map(([l, h]) => (
              <li key={l}><a href={h} className="transition hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Cancer Specialties</h3>
          <div className="mt-2 h-0.5 w-8 bg-gold" />
          <ul className="mt-5 grid gap-3 text-sm">
            {specialties.map((t) => (
              <li key={t.id}>
                <button onClick={() => { document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => onOpenTreatment(t.id), 600) }} className="text-left transition hover:text-gold">
                  {t.short}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Contact & Clinics</h3>
          <div className="mt-2 h-0.5 w-8 bg-gold" />
          <ul className="mt-5 grid gap-4 text-sm">
            {CITIES.map((c) => (
              <li key={c.city} className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {c.city}, Chhattisgarh ({c.pin})</li>
            ))}
            <li><a href={CONTACT.phoneHref} className="flex items-center gap-3 transition hover:text-gold"><Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}</a></li>
            <li><a href={CONTACT.emailHref} className="flex items-center gap-3 break-all transition hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" /> {CONTACT.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Dr. Deewan Cancer Clinic · Dr. Aditi Deewan. All rights reserved.</p>
          <p className="max-w-xl text-white/50 md:text-right">
            Medical Disclaimer: Information on this website is for educational purposes and does not replace professional medical consultation.
          </p>
        </div>
      </div>

      <a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white shadow-xl transition hover:bg-gold">
        <ArrowUp className="h-5 w-5" />
      </a>
    </footer>
  )
}
