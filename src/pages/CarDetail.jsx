import { useMemo, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, GitCompareArrows, Share2, Check, ChevronLeft, ChevronRight, X, Gauge, Zap, Wind, Cog, Fuel, Settings, Car as CarIcon, Calendar, Mail } from 'lucide-react'
import { getCar, CARS } from '../data/cars.js'
import { useStore } from '../context/StoreContext.jsx'
import CarCard from '../components/CarCard.jsx'
import Reveal from '../components/Reveal.jsx'

export default function CarDetail() {
  const { id } = useParams()
  const car = getCar(id)
  const { toggleWishlist, toggleCompare, isWishlisted, isCompared } = useStore()
  const [imgIdx, setImgIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const [enquire, setEnquire] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const related = useMemo(() => {
    if (!car) return []
    return CARS.filter((c) => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 3)
  }, [car])

  if (!car) return <Navigate to="/explore" replace />

  const gallery = car.gallery
  const share = async () => {
    const url = window.location.href
    try { await navigator.clipboard.writeText(url) } catch { /* clipboard unavailable */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const specs = [
    { icon: Cog, label: 'Engine', value: car.engine },
    { icon: Gauge, label: 'Power', value: `${car.hp} hp` },
    { icon: Zap, label: 'Torque', value: `${car.torqueNm.toLocaleString()} Nm` },
    { icon: Wind, label: 'Top Speed', value: `${car.topSpeedKmh} km/h` },
    { icon: Zap, label: '0–100 km/h', value: `${car.zeroTo100} s` },
    { icon: Settings, label: 'Transmission', value: car.transmission },
    { icon: CarIcon, label: 'Drivetrain', value: car.drivetrain },
    { icon: Fuel, label: 'Fuel Type', value: car.fuel },
  ]

  return (
    <div className="pb-24">
      {/* Gallery hero */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-coal">
          <AnimatePresence mode="wait">
            <motion.img key={imgIdx} src={gallery[imgIdx]} alt={`${car.brand} ${car.model} — view ${imgIdx + 1}`}
              initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full object-cover" />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <button onClick={() => setImgIdx((imgIdx - 1 + gallery.length) % gallery.length)} aria-label="Previous image" className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-ink/60 backdrop-blur border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition"><ChevronLeft size={20} /></button>
          <button onClick={() => setImgIdx((imgIdx + 1) % gallery.length)} aria-label="Next image" className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-ink/60 backdrop-blur border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition"><ChevronRight size={20} /></button>
          <div className="absolute bottom-5 left-5 md:left-10">
            <p className="text-gold text-[11px] tracking-[0.4em] uppercase">{car.brand} · {car.year}</p>
            <h1 className="font-serif text-4xl md:text-7xl mt-2">{car.model}</h1>
          </div>
          <span className="absolute top-5 right-5 md:top-24 md:right-8 bg-gold text-ink text-[10px] md:text-[11px] font-semibold tracking-[0.25em] uppercase px-3 py-1.5">{car.badge}</span>
        </div>
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex gap-3 mt-4 overflow-x-auto no-scrollbar">
          {gallery.map((g, i) => (
            <button key={i} onClick={() => setImgIdx(i)} className={`shrink-0 w-28 h-16 md:w-36 md:h-20 overflow-hidden border-2 transition ${i === imgIdx ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={g} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
          <span className="self-center text-muted text-xs ml-2 whitespace-nowrap">{imgIdx + 1} / {gallery.length} — front, detail &amp; interior views</span>
        </div>
      </section>

      {/* Intro + actions */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-12 grid lg:grid-cols-[1fr_360px] gap-10 items-start">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-muted">
            <span className="flex items-center gap-1.5"><Calendar size={13} className="text-gold" /> {car.year}</span>
            <span>·</span><span>{car.category}</span><span>·</span><span>{car.bodyType}</span>
            <span className="text-emerald-400 normal-case tracking-normal text-sm flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Available to order</span>
          </div>
          <p className="text-bone/90 text-lg leading-relaxed mt-6">{car.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5 border border-white/5 mt-8">
            {[
              { l: 'Power', v: `${car.hp} hp` },
              { l: '0–100 km/h', v: `${car.zeroTo100} s` },
              { l: 'Top Speed', v: `${car.topSpeedKmh} km/h` },
              { l: 'Torque', v: `${car.torqueNm.toLocaleString()} Nm` },
            ].map((s) => (
              <div key={s.l} className="bg-coal p-5 text-center">
                <p className="font-serif text-2xl md:text-3xl text-gold">{s.v}</p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-muted mt-1.5">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-coal border border-white/10 p-6 lg:sticky lg:top-24">
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted">Starting from</p>
            <p className="font-serif text-4xl text-gold mt-2">{car.priceLabel}</p>
            <p className="text-muted text-xs mt-2">Indicative starting price, USD. Final specification and delivery on enquiry.</p>
            <div className="space-y-3 mt-6">
              <button onClick={() => toggleWishlist(car.id)} className={`w-full py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition flex items-center justify-center gap-2 ${isWishlisted(car.id) ? 'bg-gold text-ink' : 'bg-bone text-ink hover:bg-gold'}`}>
                <Heart size={15} fill={isWishlisted(car.id) ? 'currentColor' : 'none'} /> {isWishlisted(car.id) ? 'In Your Dream Garage' : 'Add to Wishlist'}
              </button>
              <button onClick={() => toggleCompare(car.id)} className={`w-full py-3.5 text-xs font-semibold tracking-[0.2em] uppercase border transition flex items-center justify-center gap-2 ${isCompared(car.id) ? 'border-gold text-gold' : 'border-white/20 hover:border-gold hover:text-gold'}`}>
                <GitCompareArrows size={15} /> {isCompared(car.id) ? 'Added to Compare' : 'Add to Comparison'}
              </button>
              <button onClick={share} className="w-full py-3.5 text-xs font-semibold tracking-[0.2em] uppercase border border-white/20 hover:border-gold hover:text-gold transition flex items-center justify-center gap-2">
                {copied ? <><Check size={15} className="text-gold" /> Link Copied</> : <><Share2 size={15} /> Share Vehicle</>}
              </button>
              <button onClick={() => { setEnquire(true); setSent(false) }} className="w-full py-3.5 text-xs font-semibold tracking-[0.2em] uppercase bg-gold text-ink hover:bg-bone transition flex items-center justify-center gap-2">
                <Mail size={15} /> Enquire About This Car
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Specs */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-16">
        <Reveal>
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Performance Specifications</p>
          <h2 className="font-serif text-3xl md:text-5xl mt-3">ENGINEERED TO MAKE<br />HEARTS RACE.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 mt-8">
          {specs.map((s) => (
            <div key={s.label} className="bg-coal p-6">
              <s.icon size={18} className="text-gold" />
              <p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-4">{s.label}</p>
              <p className="font-medium mt-1.5 leading-snug">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Design & engineering */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-16 grid md:grid-cols-3 gap-6">
        {[
          { t: 'Exterior Design', d: `Every line of the ${car.model} is drawn with intent — from its stance to its surfacing, the silhouette is unmistakably ${car.brand}. Form follows speed, and speed follows form.` },
          { t: 'Interior Craftsmanship', d: 'Hand-finished materials, precision-milled controls and a driver-focused cockpit. The cabin is a private space — quiet at a cruise, alive when you ask it to be.' },
          { t: 'Technology & Performance', d: `A ${car.engine.toLowerCase()} delivering ${car.hp} hp through a ${car.transmission.toLowerCase()}, with ${car.drivetrain} traction. The numbers tell one story; the drive tells the rest.` },
        ].map((s) => (
          <Reveal key={s.t}>
            <div className="bg-coal border border-white/5 p-7 h-full">
              <span className="block w-10 h-px bg-gold mb-5" />
              <h3 className="font-serif text-2xl">{s.t}</h3>
              <p className="text-muted text-sm leading-relaxed mt-3">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 mt-20">
          <Reveal className="flex items-end justify-between">
            <h2 className="font-serif text-3xl md:text-4xl">YOU MAY ALSO ADORE</h2>
            <Link to="/explore" className="text-gold text-xs tracking-[0.25em] uppercase hidden sm:block">View all →</Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {related.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        </section>
      )}

      {/* Enquiry modal */}
      <AnimatePresence>
        {enquire && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-ink/90 backdrop-blur flex items-center justify-center p-5" onClick={() => setEnquire(false)}>
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}
              className="bg-coal border border-white/10 max-w-md w-full p-7 relative">
              <button onClick={() => setEnquire(false)} aria-label="Close" className="absolute top-4 right-4 hover:text-gold"><X size={20} /></button>
              {sent ? (
                <div className="text-center py-8">
                  <Check size={40} className="text-gold mx-auto" />
                  <h3 className="font-serif text-3xl mt-4">Enquiry received.</h3>
                  <p className="text-muted text-sm mt-3 leading-relaxed">Thank you, {form.name.split(' ')[0] || 'friend'}. Our concierge will contact you about the {car.brand} {car.model} within one working day.</p>
                  <button onClick={() => setEnquire(false)} className="mt-7 bg-gold text-ink px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase">Close</button>
                </div>
              ) : (
                <>
                  <p className="text-gold text-[11px] tracking-[0.35em] uppercase">Enquire</p>
                  <h3 className="font-serif text-3xl mt-2">{car.brand} {car.model}</h3>
                  <p className="text-muted text-sm mt-1">From {car.priceLabel} · {car.year}</p>
                  <form className="mt-6 space-y-3" onSubmit={(e) => { e.preventDefault(); if (form.name.trim() && form.email.includes('@')) setSent(true) }}>
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="w-full bg-ink border border-white/15 px-4 py-3 text-sm outline-none focus:border-gold" />
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full bg-ink border border-white/15 px-4 py-3 text-sm outline-none focus:border-gold" />
                    <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your message — preferred specification, trade-in, delivery…" className="w-full bg-ink border border-white/15 px-4 py-3 text-sm outline-none focus:border-gold resize-none" />
                    <button className="w-full bg-gold text-ink py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-bone transition">Send Enquiry</button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
