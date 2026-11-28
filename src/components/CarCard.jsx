import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, GitCompareArrows, Eye, Gauge, Zap, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'

export default function CarCard({ car }) {
  const { toggleWishlist, toggleCompare, isWishlisted, isCompared } = useStore()
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-card border border-white/5 hover:border-gold/40 transition-colors duration-300 overflow-hidden flex flex-col"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <Link to={`/car/${car.id}`}>
          <img src={car.image} alt={`${car.brand} ${car.model}`} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-3 left-3 bg-ink/80 backdrop-blur px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/30">{car.badge}</span>
        <button onClick={() => toggleWishlist(car.id)} aria-label="Add to wishlist"
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border backdrop-blur transition ${isWishlisted(car.id) ? 'bg-gold text-ink border-gold' : 'bg-ink/60 text-bone border-white/20 hover:border-gold'}`}>
          <Heart size={16} fill={isWishlisted(car.id) ? 'currentColor' : 'none'} />
        </button>
        <span className="absolute bottom-3 left-4 text-[11px] tracking-[0.3em] uppercase text-silver/90">{car.brand} · {car.year}</span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl leading-tight">{car.model}</h3>
            <p className="text-muted text-xs tracking-[0.2em] uppercase mt-1">{car.brand}</p>
          </div>
          <p className="font-serif text-lg text-gold whitespace-nowrap">{car.priceLabel}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-white/5 text-center">
          <div><p className="flex items-center justify-center gap-1 text-[10px] tracking-widest uppercase text-muted"><Gauge size={11} /> Power</p><p className="font-semibold mt-1">{car.hp} <span className="text-muted text-xs font-normal">hp</span></p></div>
          <div><p className="flex items-center justify-center gap-1 text-[10px] tracking-widest uppercase text-muted"><Zap size={11} /> 0–100</p><p className="font-semibold mt-1">{car.zeroTo100} <span className="text-muted text-xs font-normal">s</span></p></div>
          <div><p className="flex items-center justify-center gap-1 text-[10px] tracking-widest uppercase text-muted"><Eye size={11} /> Top</p><p className="font-semibold mt-1">{car.topSpeedKmh} <span className="text-muted text-xs font-normal">km/h</span></p></div>
        </div>
        <div className="flex gap-2 mt-5">
          <Link to={`/car/${car.id}`} className="flex-1 bg-gold text-ink text-center text-xs font-semibold tracking-[0.2em] uppercase py-3 hover:bg-bone transition-colors flex items-center justify-center gap-2">
            View Details <ArrowRight size={14} />
          </Link>
          <button onClick={() => toggleCompare(car.id)} aria-label="Add to compare"
            className={`w-11 flex items-center justify-center border transition ${isCompared(car.id) ? 'bg-gold/20 border-gold text-gold' : 'border-white/15 text-bone hover:border-gold hover:text-gold'}`}>
            <GitCompareArrows size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
