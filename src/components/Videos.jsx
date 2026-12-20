import { useState } from 'react'
import { Play, Clapperboard } from 'lucide-react'
import { YoutubeIcon } from './BrandIcons'
import Modal from './Modal'
import { VIDEOS, SOCIAL } from '../data'

export default function Videos() {
  const [playing, setPlaying] = useState(null)

  return (
    <section id="videos" className="bg-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow"><Clapperboard className="h-4 w-4" /> Videos</span>
          <h2 className="section-title mt-4">Watch Expert Insights</h2>
          <div className="gold-rule" />
          <p className="mt-5 text-lg">Short, clear explanations from Dr. Aditi Deewan on cancer, its treatment and recovery.</p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v, i) => {
            const url = v.youtubeId ? `https://www.youtube.com/watch?v=${v.youtubeId}` : SOCIAL.youtube
            return (
              <article key={i} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:shadow-2xl hover:shadow-navy/10">
                <button
                  onClick={() => (v.youtubeId ? setPlaying(v) : window.open(url, '_blank', 'noopener'))}
                  className="relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-navy to-teal-dark"
                  aria-label={`Play: ${v.title}`}
                >
                  {v.youtubeId ? (
                    <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <span className="absolute inset-0 flex items-end p-4 text-left text-xs font-semibold uppercase tracking-widest text-white/50">Video coming soon</span>
                  )}
                  <span className="absolute inset-0 bg-navy/20 transition group-hover:bg-navy/40" />
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-xl transition group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-teal text-teal" />
                  </span>
                  {v.duration && <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">{v.duration}</span>}
                </button>
                <div className="p-6">
                  <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-snug">{v.title}</h3>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FF0000]/10 px-4 py-2 text-sm font-semibold text-[#CC0000] transition hover:bg-[#FF0000] hover:text-white">
                    <YoutubeIcon className="h-4 w-4" /> Watch on YouTube
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <Modal open={!!playing} onClose={() => setPlaying(null)} label={playing?.title} className="max-w-4xl" dark>
        {playing && (
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&rel=0`}
              title={playing.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </section>
  )
}
