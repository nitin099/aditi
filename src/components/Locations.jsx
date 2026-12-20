import { MapPin, Phone, Navigation, PhoneCall, Building2, Hospital } from 'lucide-react'
import { LOCATIONS, CONTACT } from '../data'

const GRADIENTS = ['from-navy to-teal-dark', 'from-teal-dark to-navy-700', 'from-navy-700 to-navy']

export default function Locations() {
  return (
    <section id="locations" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow"><MapPin className="h-4 w-4" /> Locations</span>
          <h2 className="section-title mt-4">Consultation Locations Across Chhattisgarh</h2>
          <div className="gold-rule" />
          <p className="mt-5 text-lg">
            Dr. Aditi Deewan is available for consultation at selected hospitals and clinics across Chhattisgarh. Contact the respective
            location to confirm appointment availability.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <article key={l.name} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-navy/5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10">
              <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${GRADIENTS[i % 3]}`}>
                {l.image ? (
                  <img src={l.image} alt={l.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
                    <Hospital className="absolute bottom-4 right-4 h-24 w-24 text-white/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-2xl bg-white/10 p-4 backdrop-blur"><Building2 className="h-10 w-10 text-white" /></span>
                    </div>
                  </>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
                  {l.city}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-navy">{l.name}</h3>
                <p className="mt-3 flex items-start gap-2 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" /> {l.city}, Chhattisgarh {l.pin}
                </p>
                <a href={CONTACT.phoneHref} className="mt-2 flex items-center gap-2 text-sm transition hover:text-teal">
                  <Phone className="h-4 w-4 shrink-0 text-teal" /> {CONTACT.phone}
                </a>
                <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
                  <a href={l.maps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-navy px-3 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                  <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-1.5 rounded-full bg-teal px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark">
                    <PhoneCall className="h-4 w-4" /> Call Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
