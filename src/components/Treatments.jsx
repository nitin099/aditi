import { ArrowRight, CheckCircle2, CalendarCheck, Microscope, PhoneCall } from 'lucide-react'
import Modal from './Modal'
import { TREATMENTS, CONTACT } from '../data'

export default function Treatments({ onBook, openId, setOpenId }) {
  const active = TREATMENTS.find((t) => t.id === openId)

  return (
    <section id="treatments" className="bg-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow"><Microscope className="h-4 w-4" /> Treatments & Services</span>
          <h2 className="section-title mt-4">Specialized Cancer Treatment</h2>
          <div className="gold-rule" />
          <p className="mt-5 text-lg">
            Combining deep clinical knowledge, precision in technique, and a strong commitment to patient-centered care.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t) => (
            <article
              id={t.id}
              key={t.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal to-gold transition duration-500 group-hover:scale-x-100" />
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal transition group-hover:bg-teal group-hover:text-white">
                <t.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{t.summary}</p>
              <ul className="mt-5 grid gap-2.5">
                {t.procedures.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-navy">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                <button onClick={() => setOpenId(t.id)} className="flex items-center gap-1.5 text-sm font-bold text-teal transition hover:gap-2.5">
                  Learn More <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => onBook(t.title)} className="rounded-full border border-gold/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-white">
                  Book Consult
                </button>
              </div>
            </article>
          ))}

          {/* CTA card fills the remaining grid space */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-teal-dark p-8 text-white sm:col-span-2 lg:col-span-2">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[18px] border-gold/30" />
            <div className="relative">
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">Not sure which specialty you need?</h3>
              <p className="mt-3 max-w-lg text-white/80">
                Share your reports and concerns — Dr. Aditi Deewan will review your case and guide you towards the right treatment plan.
              </p>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <button onClick={() => onBook()} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy transition hover:bg-gold hover:text-white">
                <CalendarCheck className="h-4 w-4" /> MAKE APPOINTMENT
              </button>
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-2.5 text-sm font-bold text-white transition hover:border-white">
                <PhoneCall className="h-4 w-4" /> {CONTACT.phone}
              </a>
            </div>
          </article>
        </div>
      </div>

      <Modal open={!!active} onClose={() => setOpenId(null)} label={active?.title} className="max-w-xl">
        {active && (
          <>
            <div className="bg-gradient-to-br from-navy to-navy-700 p-8 text-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10"><active.icon className="h-7 w-7 text-gold" /></span>
              <h3 className="mt-4 text-2xl font-extrabold text-white">{active.title}</h3>
              <p className="mt-2 text-white/80">{active.summary}</p>
            </div>
            <div className="p-8">
              <h4 className="text-sm font-bold uppercase tracking-widest">Procedures & Approach</h4>
              <ul className="mt-4 grid gap-3">
                {active.procedures.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl bg-soft p-3.5 text-sm font-medium text-navy">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" /> {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm">
                Every treatment plan by Dr. Aditi Deewan is individualised after a detailed evaluation of your reports, discussed with you
                clearly, and planned with a multidisciplinary team where needed.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => { const title = active.title; setOpenId(null); onBook(title) }} className="btn-primary">
                  <CalendarCheck className="h-4 w-4" /> Book Consult
                </button>
                <a href={CONTACT.phoneHref} className="btn-outline"><PhoneCall className="h-4 w-4" /> Call Now</a>
              </div>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}
