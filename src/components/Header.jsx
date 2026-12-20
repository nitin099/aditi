import { useEffect, useState } from 'react'
import { MapPin, Mail, Phone, ChevronDown, Menu, X, CalendarCheck } from 'lucide-react'
import logo from '../assets/logo.png'
import { CONTACT, CITIES, TREATMENTS } from '../data'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Specialist', href: '#about' },
  { label: 'Cancer & Treatment', href: '#treatments', dropdown: true },
  { label: 'Locations', href: '#locations' },
  { label: 'Videos', href: '#videos' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Header({ onBook, onOpenTreatment }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [mobileDrop, setMobileDrop] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTreatment = (id) => {
    setMobile(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => onOpenTreatment(id), 450)
  }

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden bg-navy text-[13px] text-white/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold" />
              {CITIES.map((c, i) => (
                <span key={c.city}>
                  {c.city} ({c.pin}){i < CITIES.length - 1 && <span className="mx-2 text-white/30">|</span>}
                </span>
              ))}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href={CONTACT.emailHref} className="flex items-center gap-1.5 transition hover:text-gold">
              <Mail className="h-4 w-4 text-gold" /> {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="flex items-center gap-1.5 transition hover:text-gold">
              <Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}
            </a>
            <button onClick={() => onBook()} className="rounded-full bg-teal px-4 py-1.5 text-xs font-bold tracking-wider text-white transition hover:bg-teal-dark">
              MAKE APPOINTMENT
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-lg shadow-navy/5' : 'border-b border-slate-100'}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <a href="#home" className="shrink-0" aria-label="Dr. Deewan Cancer Clinic – Home">
            <img src={logo} alt="Dr. Deewan Cancer Clinic" className={`w-auto transition-all ${scrolled ? 'h-12' : 'h-14 lg:h-16'}`} />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {LINKS.map((l) =>
              l.dropdown ? (
                <li key={l.label} className="group relative">
                  <a href={l.href} className="flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-semibold uppercase tracking-wide text-navy transition hover:text-teal">
                    {l.label} <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                  </a>
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl shadow-navy/10">
                      <div className="h-1 rounded-full bg-gradient-to-r from-teal via-gold to-navy" />
                      {TREATMENTS.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => goTreatment(t.id)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-navy transition hover:bg-teal-50 hover:text-teal"
                        >
                          <t.icon className="h-4 w-4 text-teal" /> {t.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={l.label}>
                  <a href={l.href} className="rounded-lg px-3 py-2 text-[13px] font-semibold uppercase tracking-wide text-navy transition hover:text-teal">
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <a href={CONTACT.phoneHref} className="hidden rounded-full border border-slate-200 p-2.5 text-teal sm:inline-flex xl:hidden" aria-label="Call">
              <Phone className="h-5 w-5" />
            </a>
            <button onClick={() => onBook()} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex lg:hidden xl:inline-flex">
              <CalendarCheck className="h-4 w-4" /> Book
            </button>
            <button onClick={() => setMobile((m) => !m)} className="rounded-xl p-2 text-navy xl:hidden" aria-label="Menu" aria-expanded={mobile}>
              {mobile ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobile && (
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-6 xl:hidden">
            <ul className="divide-y divide-slate-100">
              {LINKS.map((l) =>
                l.dropdown ? (
                  <li key={l.label}>
                    <button onClick={() => setMobileDrop((d) => !d)} className="flex w-full items-center justify-between py-3.5 text-sm font-semibold uppercase tracking-wide text-navy">
                      {l.label} <ChevronDown className={`h-4 w-4 transition ${mobileDrop ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileDrop && (
                      <div className="mb-3 grid gap-1 rounded-2xl bg-soft p-2">
                        {TREATMENTS.map((t) => (
                          <button key={t.id} onClick={() => goTreatment(t.id)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-navy">
                            <t.icon className="h-4 w-4 text-teal" /> {t.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={l.label}>
                    <a href={l.href} onClick={() => setMobile(false)} className="block py-3.5 text-sm font-semibold uppercase tracking-wide text-navy">
                      {l.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-4 grid gap-2 text-sm">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 text-navy"><Phone className="h-4 w-4 text-teal" /> {CONTACT.phone}</a>
              <a href={CONTACT.emailHref} className="flex items-center gap-2 text-navy"><Mail className="h-4 w-4 text-teal" /> {CONTACT.email}</a>
            </div>
            <button onClick={() => { setMobile(false); onBook() }} className="btn-primary mt-5 w-full">
              <CalendarCheck className="h-4 w-4" /> MAKE APPOINTMENT
            </button>
          </div>
        )}
      </header>
    </>
  )
}
