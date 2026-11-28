import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2, Share2, Check, GitCompareArrows, Gauge, Wallet } from 'lucide-react'
import { getCar } from '../data/cars.js'
import { useStore } from '../context/StoreContext.jsx'
import CarCard from '../components/CarCard.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Garage() {
  const { wishlist, toggleWishlist } = useStore()
  const [copied, setCopied] = useState(false)
  const cars = useMemo(() => wishlist.map(getCar).filter(Boolean), [wishlist])
  const totalValue = cars.reduce((s, c) => s + c.priceUSD, 0)
  const totalHp = cars.reduce((s, c) => s + c.hp, 0)

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* noop */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Your Private Collection</p>
        <h1 className="font-serif text-4xl md:text-6xl mt-3">DREAM <span className="italic text-gold">GARAGE.</span></h1>
        <p className="text-muted mt-3 max-w-xl">The cars you love, saved in one place. Your garage is stored on this device, so it’s here whenever you return.</p>

        {cars.length === 0 ? (
          <Reveal>
            <div className="border border-white/10 bg-coal py-24 text-center px-6 mt-12">
              <Heart size={40} className="text-gold mx-auto" />
              <p className="font-serif text-3xl mt-5">Your garage is empty — for now.</p>
              <p className="text-muted text-sm mt-3 max-w-md mx-auto">Tap the heart on any car to save it here. Start with the 1,015 hp Revuelto, or the silent majesty of the Spectre.</p>
              <Link to="/explore" className="inline-block mt-8 bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition">Explore the Collection</Link>
            </div>
          </Reveal>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 mt-10">
              <div className="bg-coal p-5"><p className="font-serif text-3xl text-gold">{cars.length}</p><p className="text-[10px] tracking-[0.25em] uppercase text-muted mt-1">Cars saved</p></div>
              <div className="bg-coal p-5"><p className="font-serif text-3xl text-gold flex items-center gap-2"><Wallet size={22} />${totalValue.toLocaleString()}</p><p className="text-[10px] tracking-[0.25em] uppercase text-muted mt-1">Total value</p></div>
              <div className="bg-coal p-5"><p className="font-serif text-3xl text-gold flex items-center gap-2"><Gauge size={22} />{totalHp.toLocaleString()} hp</p><p className="text-[10px] tracking-[0.25em] uppercase text-muted mt-1">Combined power</p></div>
              <div className="bg-coal p-5 flex flex-col gap-2 justify-center">
                <Link to="/compare" className="bg-gold text-ink text-center py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-bone transition flex items-center justify-center gap-2"><GitCompareArrows size={14} /> Compare Selected</Link>
                <button onClick={share} className="border border-white/20 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition flex items-center justify-center gap-2">
                  {copied ? <><Check size={14} className="text-gold" /> Link Copied</> : <><Share2 size={14} /> Share Garage</>}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {cars.map((car) => (
                <div key={car.id} className="relative">
                  <CarCard car={car} />
                  <button onClick={() => toggleWishlist(car.id)} className="absolute top-3 right-14 z-10 w-9 h-9 bg-ink/70 backdrop-blur border border-white/20 flex items-center justify-center hover:border-red-400 hover:text-red-400 transition" aria-label={`Remove ${car.model}`}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
