import { Award, GraduationCap, Stethoscope, HeartHandshake, Quote, CalendarCheck } from 'lucide-react'
import doctor from '../assets/dr-aditi-deewan.jpg'

const CREDENTIALS = [
  { icon: GraduationCap, title: 'M.Ch. – Surgical Oncology', sub: 'Cancer Institute (WIA), Adyar, Chennai' },
  { icon: Award, title: 'M.S.', sub: 'Mahatma Gandhi Medical College, Indore' },
]

const INTERESTS = ['Breast cancer', 'Gynaecological cancers', 'Thoracic oncology', 'Minimally invasive & robotic cancer surgery']

export default function About({ onBook }) {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="eyebrow"><Stethoscope className="h-4 w-4" /> Specialist</span>
          <h2 className="section-title mt-4">Meet Your Doctor</h2>
          <div className="gold-rule" />
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          {/* Profile card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-soft shadow-xl shadow-navy/5">
              <img src={doctor} alt="Dr. Aditi Deewan" loading="lazy" className="aspect-[5/4] w-full object-cover object-[50%_15%]" />
              <div className="p-7">
                <h3 className="text-2xl font-extrabold">Dr. Aditi Deewan</h3>
                <p className="mt-1 font-semibold text-teal">Consultant Surgical Oncologist</p>
                <p className="text-sm text-slate-500">M.S., M.Ch. (Surgical Oncology)</p>
                <div className="mt-6 grid gap-3">
                  {CREDENTIALS.map((c) => (
                    <div key={c.title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                      <span className="rounded-xl bg-teal-50 p-2.5"><c.icon className="h-5 w-5 text-teal" /></span>
                      <div>
                        <p className="font-bold text-navy">{c.title}</p>
                        <p className="text-sm">{c.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed">
              Dr. Aditi Deewan is a <strong className="text-navy">trained Surgical Oncologist</strong> with specialised experience in the
              comprehensive surgical management of cancer.
            </p>
            <p className="mt-4 leading-relaxed">
              She completed her <strong className="text-navy">M.Ch. in Surgical Oncology</strong> from the prestigious{' '}
              <strong className="text-navy">Cancer Institute (WIA), Adyar, Chennai</strong>, and her <strong className="text-navy">M.S.</strong> from{' '}
              <strong className="text-navy">Mahatma Gandhi Medical College, Indore</strong>.
            </p>

            <h4 className="mt-8 text-sm font-bold uppercase tracking-widest text-navy">Clinical Interests</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTERESTS.map((i) => (
                <span key={i} className="rounded-full border border-teal/20 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-dark">{i}</span>
              ))}
            </div>

            <div className="mt-8 flex gap-4 rounded-3xl border border-slate-100 bg-soft p-6">
              <span className="h-fit rounded-2xl bg-white p-3 shadow-sm"><HeartHandshake className="h-6 w-6 text-gold" /></span>
              <div>
                <h4 className="font-bold">Philosophy of Care</h4>
                <p className="mt-2 leading-relaxed">
                  She believes cancer care goes beyond surgery — every patient deserves an individualised treatment plan, clear
                  communication, compassionate support, and evidence-based care.
                </p>
              </div>
            </div>

            <figure className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-700 p-8 text-white">
              <Quote className="absolute -right-2 -top-2 h-28 w-28 text-white/5" />
              <div className="mb-4 h-1 w-12 rounded-full bg-gold" />
              <blockquote className="text-2xl font-extrabold leading-snug sm:text-3xl">
                Expertise. <span className="text-teal-300">Compassion.</span> Commitment to Cancer Care.
              </blockquote>
              <button onClick={() => onBook()} className="btn-primary mt-6">
                <CalendarCheck className="h-4 w-4" /> Consult Dr. Deewan
              </button>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
