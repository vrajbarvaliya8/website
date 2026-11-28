import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown, Gauge, Zap, Crown } from 'lucide-react'
import { CARS, CORE_IDS } from '../data/cars.js'
import { EDITORIAL } from '../data/editorial.js'
import { BRAND_GROUPS, monogram } from '../data/brands.js'
import CarCard from '../components/CarCard.jsx'
import Reveal from '../components/Reveal.jsx'

const HERO_IMG = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop'
const featured = CORE_IDS.map((id) => CARS.find((c) => c.id === id)).filter(Boolean)
const brandNames = BRAND_GROUPS.flatMap((g) => g.brands.map((b) => b.name))

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <motion.img src={HERO_IMG} alt="Black luxury supercar in a dark studio" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: 'easeOut' }} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pb-24 pt-40 w-full">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-gold text-[11px] md:text-xs tracking-[0.45em] uppercase mb-5">
            Beyond the ordinary · Into the extraordinary
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[0.95] max-w-4xl">
            THE ART OF<br />AUTOMOTIVE<br /><span className="italic text-gold">PERFECTION.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.9 }} className="text-muted text-base md:text-lg max-w-xl mt-6 leading-relaxed">
            Discover the machines that define performance, design, innovation, and absolute luxury.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9 }} className="flex flex-wrap gap-4 mt-9">
            <Link to="/explore" className="bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition flex items-center gap-2">Explore Collection <ArrowRight size={15} /></Link>
            <Link to="/about" className="border border-white/30 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition">Discover Our World</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="flex flex-wrap gap-x-10 gap-y-4 mt-14 pt-8 border-t border-white/10">
            <div className="animate-floaty"><p className="font-serif text-2xl md:text-3xl text-gold">1,914 hp</p><p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-1">Peak power · Rimac Nevera</p></div>
            <div className="animate-floaty" style={{ animationDelay: '0.6s' }}><p className="font-serif text-2xl md:text-3xl text-gold">1.9 s</p><p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-1">0–100 km/h · Nevera / Sapphire</p></div>
            <div className="animate-floaty" style={{ animationDelay: '1.2s' }}><p className="font-serif text-2xl md:text-3xl text-gold">480 km/h</p><p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-1">Top speed · Koenigsegg Jesko</p></div>
            <div className="animate-floaty" style={{ animationDelay: '1.8s' }}><p className="font-serif text-2xl md:text-3xl text-gold">24</p><p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-1">Masterpieces in the collection</p></div>
          </motion.div>
        </div>
        <div className="absolute bottom-6 right-6 md:right-10 hidden md:flex flex-col items-center gap-2 text-muted">
          <span className="text-[10px] tracking-[0.35em] uppercase" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <span className="w-px h-10 bg-white/20 relative overflow-hidden"><span className="absolute top-0 left-0 w-px h-3 bg-gold animate-scrolldot" /></span>
          <ArrowDown size={14} className="text-gold" />
        </div>
      </section>

      {/* Brand marquee */}
      <section className="border-y border-white/5 bg-coal py-5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[...brandNames, ...brandNames].map((b, i) => (
            <span key={i} className="mx-8 font-serif text-xl md:text-2xl tracking-[0.2em] uppercase text-silver/60">{b} <span className="text-gold mx-4">·</span></span>
          ))}
        </div>
      </section>

      {/* Featured collection */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <Reveal>
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase">The Featured Collection</p>
          <h2 className="font-serif text-4xl md:text-6xl mt-4 leading-tight">THE MACHINES<br />THAT MOVE US.</h2>
          <p className="text-muted mt-4 max-w-xl">A curated collection of automotive masterpieces — each one chosen for the way it makes a heart race.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {featured.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
        <div className="text-center mt-12">
          <Link to="/explore" className="inline-flex items-center gap-2 border border-gold/60 text-gold px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-gold hover:text-ink transition">View All 24 Cars <ArrowRight size={15} /></Link>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-coal border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Crown, n: '24', l: 'Curated masterpieces' },
            { icon: Gauge, n: '1,914 hp', l: 'Most powerful car' },
            { icon: Zap, n: '1.9 s', l: 'Fastest 0–100 km/h' },
            { icon: ArrowRight, n: '30+', l: 'Legendary marques' },
          ].map((s) => (
            <Reveal key={s.l}>
              <s.icon size={22} className="text-gold mx-auto" />
              <p className="font-serif text-4xl mt-3">{s.n}</p>
              <p className="text-muted text-[11px] tracking-[0.25em] uppercase mt-2">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <Reveal>
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Editorial</p>
          <h2 className="font-serif text-4xl md:text-6xl mt-4 leading-tight">MORE THAN MACHINES.<br /><span className="italic text-gold">A WAY OF LIFE.</span></h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Reveal className="md:row-span-2">
            <article className="group relative overflow-hidden h-full min-h-[420px] md:min-h-full cursor-pointer">
              <img src={EDITORIAL[0].image} alt={EDITORIAL[0].title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-7">
                <p className="text-gold text-[10px] tracking-[0.35em] uppercase">{EDITORIAL[0].category}</p>
                <h3 className="font-serif text-3xl md:text-4xl mt-2">{EDITORIAL[0].title}</h3>
                <p className="text-bone/80 text-sm leading-relaxed mt-3 max-w-lg">{EDITORIAL[0].text}</p>
              </div>
            </article>
          </Reveal>
          {EDITORIAL.slice(1).map((e) => (
            <Reveal key={e.title}>
              <article className="group relative overflow-hidden h-56 md:h-64 cursor-pointer">
                <img src={e.image} alt={e.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-6">
                  <p className="text-gold text-[10px] tracking-[0.35em] uppercase">{e.category}</p>
                  <h3 className="font-serif text-2xl mt-1">{e.title}</h3>
                  <p className="text-bone/75 text-sm leading-relaxed mt-2 line-clamp-2">{e.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brand universe preview */}
      <section className="bg-coal border-y border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-gold text-[11px] tracking-[0.4em] uppercase">The Brand Universe</p>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">THIRTY MARQUES.<br />ONE OBSESSION.</h2>
            </div>
            <Link to="/brands" className="text-gold text-xs tracking-[0.25em] uppercase border-b border-gold pb-1 hover:text-bone transition">Explore all brands →</Link>
          </Reveal>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-px bg-white/5 border border-white/5 mt-12">
            {brandNames.slice(0, 18).map((b) => (
              <Link key={b} to={`/explore?brand=${encodeURIComponent(b)}`} className="bg-ink hover:bg-card transition p-6 text-center group">
                <span className="block w-12 h-12 mx-auto border border-gold/50 group-hover:bg-gold group-hover:text-ink transition text-gold font-serif text-lg flex items-center justify-center">{monogram(b)}</span>
                <span className="block text-xs tracking-wider uppercase mt-3 text-bone/85">{b}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 text-center">
        <Reveal>
          <p className="font-serif italic text-2xl md:text-3xl text-gold">“Engineered to make hearts race.”</p>
          <h2 className="font-serif text-4xl md:text-6xl mt-5 leading-tight">YOUR DREAM GARAGE<br />AWAITS.</h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">Save the cars you love, compare them side by side, and enquire about the one that belongs in your life.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <Link to="/explore" className="bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition">Start Exploring</Link>
            <Link to="/contact" className="border border-white/30 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition">Talk To Us</Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
