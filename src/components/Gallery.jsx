import { useCallback, useEffect, useState } from 'react'
import { Images, ZoomIn, ChevronLeft, ChevronRight, ImageIcon, Star, Quote, MessageSquareHeart } from 'lucide-react'
import Modal from './Modal'
import doctor from '../assets/dr-aditi-deewan.jpg'
import { GALLERY, GALLERY_FILTERS, TESTIMONIALS } from '../data'

const resolve = (src) => (src === 'DOCTOR_PHOTO' ? doctor : src)
const TILE_BG = ['from-navy to-teal-dark', 'from-teal-dark to-navy-700', 'from-navy-700 to-teal', 'from-teal to-navy']

function Tile({ item, i }) {
  const src = resolve(item.src)
  if (src) return <img src={src} alt={item.caption} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${TILE_BG[i % 4]} text-white/60`}>
      <ImageIcon className="h-10 w-10" />
      <span className="text-xs font-semibold uppercase tracking-widest">Photo coming soon</span>
    </div>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const items = GALLERY.filter((g) => filter === 'All' || g.category === filter)

  const step = useCallback((d) => setLightbox((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [lightbox, step])

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow"><Images className="h-4 w-4" /> Gallery</span>
          <h2 className="section-title mt-4">Moments of Care & Commitment</h2>
          <div className="gold-rule" />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${filter === f ? 'bg-navy text-white shadow-lg shadow-navy/20' : 'bg-soft text-navy hover:bg-teal-50 hover:text-teal'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((g, i) => (
            <button key={g.caption} onClick={() => setLightbox(i)} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 text-left">
              <Tile item={g} i={i} />
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/85 via-navy/10 to-transparent p-4 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-sm font-bold text-white">{g.caption}</span>
                <span className="text-xs text-white/70">{g.category}</span>
              </span>
              <ZoomIn className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/90 p-2 text-navy opacity-0 transition group-hover:opacity-100" />
            </button>
          ))}
        </div>

        <Testimonials />
      </div>

      <Modal open={lightbox !== null} onClose={() => setLightbox(null)} label="Gallery preview" className="max-w-4xl" dark>
        {lightbox !== null && items[lightbox] && (
          <div className="relative">
            <div className="flex aspect-[4/3] max-h-[80vh] w-full items-center justify-center bg-black">
              {resolve(items[lightbox].src) ? (
                <img src={resolve(items[lightbox].src)} alt={items[lightbox].caption} className="max-h-full max-w-full object-contain" />
              ) : (
                <Tile item={items[lightbox]} i={lightbox} />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 bg-black px-6 py-4 text-white">
              <div>
                <p className="font-bold">{items[lightbox].caption}</p>
                <p className="text-sm text-white/60">{items[lightbox].category}</p>
              </div>
              <span className="text-sm text-white/60">{lightbox + 1} / {items.length}</span>
            </div>
            {items.length > 1 && (
              <>
                <button onClick={() => step(-1)} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy hover:bg-teal hover:text-white"><ChevronLeft className="h-6 w-6" /></button>
                <button onClick={() => step(1)} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy hover:bg-teal hover:text-white"><ChevronRight className="h-6 w-6" /></button>
              </>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}

function Testimonials() {
  const [idx, setIdx] = useState(0)
  const [perView, setPerView] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const calc = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1)
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const max = Math.max(0, TESTIMONIALS.length - perView)
  const current = Math.min(idx, max)
  const go = useCallback((d) => setIdx((i) => { const c = Math.min(i, max); return c + d > max ? 0 : c + d < 0 ? max : c + d }), [max])

  useEffect(() => {
    if (paused || max === 0) return
    const t = setInterval(() => go(1), 6000)
    return () => clearInterval(t)
  }, [go, paused, max])

  return (
    <div className="mt-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow"><MessageSquareHeart className="h-4 w-4" /> Patient Stories</span>
          <h2 className="section-title mt-4">What Our Patients Say</h2>
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border-2 border-navy p-2.5 text-navy transition hover:bg-navy hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full bg-teal p-3 text-white transition hover:bg-teal-dark"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="mt-10 overflow-hidden">
        <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${(current * 100) / perView}%)` }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="shrink-0 px-3" style={{ width: `${100 / perView}%` }}>
              <figure className="relative flex h-full flex-col rounded-3xl border border-slate-100 bg-soft p-7">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-teal/10" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={`h-4 w-4 ${s < t.rating ? 'fill-gold text-gold' : 'text-slate-300'}`} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">“{t.text}”</blockquote>
                <span className="mt-5 w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-dark">{t.tag}</span>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.city}</p>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: max + 1 }).map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} aria-label={`Go to slide ${i + 1}`} className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-teal' : 'w-2 bg-slate-300'}`} />
        ))}
      </div>
    </div>
  )
}
