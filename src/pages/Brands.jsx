import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BRAND_GROUPS, monogram } from '../data/brands.js'
import Reveal from '../components/Reveal.jsx'

export default function Brands() {
  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="text-gold text-[11px] tracking-[0.4em] uppercase">The Brand Universe</p>
        <h1 className="font-serif text-4xl md:text-6xl mt-3 leading-tight">THIRTY MARQUES.<br /><span className="italic text-gold">ONE OBSESSION.</span></h1>
        <p className="text-muted mt-4 max-w-2xl">From the hand-built ateliers of Modena to the electric pioneers of California — the manufacturers that define what a car can be, grouped by the culture that made them.</p>

        {BRAND_GROUPS.map((g) => (
          <section key={g.group} className="mt-16">
            <Reveal>
              <div className="flex items-baseline gap-4 border-b border-gold/30 pb-4">
                <h2 className="font-serif text-2xl md:text-3xl">{g.group}</h2>
                <p className="text-muted text-sm hidden md:block">{g.tagline}</p>
              </div>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 mt-6">
              {g.brands.map((b) => (
                <article key={b.name} className="bg-ink hover:bg-card transition p-6 flex flex-col group">
                  <div className="flex items-start justify-between">
                    <span className="w-14 h-14 border border-gold/50 group-hover:bg-gold group-hover:text-ink transition text-gold font-serif text-xl flex items-center justify-center">{monogram(b.name)}</span>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-muted">{g.group.split(' ')[0]}</span>
                  </div>
                  <h3 className="font-serif text-2xl mt-5">{b.name}</h3>
                  <p className="text-muted text-sm leading-relaxed mt-2 flex-1">{b.desc}</p>
                  <p className="text-xs mt-4"><span className="text-muted tracking-widest uppercase">Signature · </span><span className="text-gold">{b.signature}</span></p>
                  <div className="flex gap-2 mt-5">
                    <Link to={`/explore?brand=${encodeURIComponent(b.name)}`} className="flex-1 text-center border border-white/15 py-2.5 text-[11px] tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition">Explore Brand</Link>
                    <Link to={`/car/${b.carId}`} aria-label={`View ${b.signature}`} className="w-10 flex items-center justify-center border border-white/15 hover:border-gold hover:text-gold transition"><ArrowUpRight size={15} /></Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <Reveal className="text-center mt-20">
          <p className="font-serif italic text-2xl text-gold">Can’t decide between Maranello and Sant’Agata?</p>
          <Link to="/compare" className="inline-flex items-center gap-2 mt-5 bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition">Compare Cars <ArrowRight size={15} /></Link>
        </Reveal>
      </div>
    </div>
  )
}
