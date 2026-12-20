import { CalendarCheck, PhoneCall, HeartPulse, ShieldCheck, GraduationCap, Sparkles } from 'lucide-react'
import doctor from '../assets/dr-aditi-deewan.jpg'

export default function Hero({ onBook }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-soft via-white to-white">
      {/* decorative */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border-[28px] border-gold/10" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-teal/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-5 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up lg:col-span-3">
          <span className="eyebrow"><HeartPulse className="h-4 w-4" /> Personalized Cancer Care</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            Welcome to the <span className="relative whitespace-nowrap text-teal">
              Care
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-gold" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2 9 Q 50 0 98 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{' '}
            You Deserve
          </h1>

          <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border-l-4 border-gold bg-white px-5 py-3 shadow-sm">
            <Sparkles className="h-5 w-5 text-gold" />
            <p className="text-lg font-semibold italic text-navy">Your health is our priority</p>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
            You’re more than just a patient — you’re a person with a story. <strong className="text-navy">Dr. Aditi Deewan</strong> is here to listen,
            guide, and help you take control of your health with surgical cancer care that’s tailored to you.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => onBook()} className="btn-primary !px-7 !py-3.5">
              <CalendarCheck className="h-5 w-5" /> MAKE APPOINTMENT
            </button>
            <a href="#contact" className="btn-outline !px-7 !py-3">
              <PhoneCall className="h-5 w-5" /> CONTACT US
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-8">
            {[
              ['M.Ch.', 'Surgical Oncology'],
              ['3', 'Cities in Chhattisgarh'],
              ['7+', 'Cancer Specialties'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl font-extrabold text-navy sm:text-3xl">{v}</dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:.15s] lg:col-span-2">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-gradient-to-br from-teal to-navy" />
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-2xl">
            <img src={doctor} alt="Dr. Aditi Deewan, Consultant Surgical Oncologist" className="aspect-[4/5] w-full object-cover object-top" fetchpriority="high" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent px-6 pb-6 pt-20">
              <p className="text-xl font-bold text-white">Dr. Aditi Deewan</p>
              <p className="text-sm text-white/80">Consultant Surgical Oncologist</p>
            </div>
          </div>
          <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-10">
            <span className="rounded-xl bg-teal-50 p-2"><GraduationCap className="h-5 w-5 text-teal" /></span>
            <div className="text-xs leading-tight">
              <p className="font-bold text-navy">M.S., M.Ch.</p>
              <p className="text-slate-500">Cancer Institute, Adyar</p>
            </div>
          </div>
          <div className="absolute -right-2 bottom-28 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-8">
            <span className="rounded-xl bg-gold/10 p-2"><ShieldCheck className="h-5 w-5 text-gold" /></span>
            <div className="text-xs leading-tight">
              <p className="font-bold text-navy">Evidence-based</p>
              <p className="text-slate-500">Compassionate care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
