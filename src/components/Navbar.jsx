import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Heart, GitCompareArrows, Menu, X, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import { CARS } from '../data/cars.js'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/brands', label: 'Brands' },
  { to: '/garage', label: 'Collection' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const { wishlist, compare } = useStore()
  const navigate = useNavigate()
  const inputRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { if (searchOpen) inputRef.current?.focus() }, [searchOpen])

  const results = q.trim()
    ? CARS.filter((c) => `${c.brand} ${c.model}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6)
    : []

  const go = (id) => { setSearchOpen(false); setQ(''); navigate(`/car/${id}`) }

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink/85 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 border border-gold flex items-center justify-center font-serif text-2xl text-gold">V</span>
            <span className="leading-none">
              <span className="block font-serif text-xl md:text-2xl tracking-[0.28em]">VELOCITY</span>
              <span className="block text-[9px] tracking-[0.4em] text-muted mt-1">BEYOND THE ORDINARY</span>
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-9">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => `text-[11px] tracking-[0.3em] uppercase transition hover:text-gold ${isActive ? 'text-gold' : 'text-bone/85'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 md:gap-2">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="w-10 h-10 flex items-center justify-center hover:text-gold transition"><Search size={19} /></button>
            <Link to="/garage" aria-label="Dream garage" className="relative w-10 h-10 hidden sm:flex items-center justify-center hover:text-gold transition">
              <Heart size={19} />
              {wishlist.length > 0 && <span className="absolute top-0 right-0 bg-gold text-ink text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center px-1">{wishlist.length}</span>}
            </Link>
            <Link to="/compare" aria-label="Compare" className="relative w-10 h-10 hidden sm:flex items-center justify-center hover:text-gold transition">
              <GitCompareArrows size={19} />
              {compare.length > 0 && <span className="absolute top-0 right-0 bg-gold text-ink text-[10px] font-bold min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center px-1">{compare.length}</span>}
            </Link>
            <Link to="/contact" className="hidden md:inline-flex ml-2 border border-gold/60 text-gold text-[11px] tracking-[0.25em] uppercase px-5 py-2.5 hover:bg-gold hover:text-ink transition">Enquire</Link>
            <button onClick={() => setDrawer(true)} aria-label="Menu" className="w-10 h-10 flex lg:hidden items-center justify-center hover:text-gold transition"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-xl flex flex-col">
          <div className="flex items-center justify-between px-5 py-5">
            <span className="font-serif text-2xl tracking-[0.28em]">VELOCITY</span>
            <button onClick={() => setDrawer(false)} aria-label="Close menu" className="w-10 h-10 flex items-center justify-center hover:text-gold"><X size={24} /></button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
            {[...LINKS, { to: '/compare', label: 'Compare' }, { to: '/contact', label: 'Contact' }].map((l, i) => (
              <Link key={l.to} to={l.to} onClick={() => setDrawer(false)}
                className="font-serif text-4xl py-3 border-b border-white/5 hover:text-gold transition flex items-center justify-between">
                {l.label} <ArrowRight size={20} className="text-gold" />
                <span className="sr-only">{i}</span>
              </Link>
            ))}
          </nav>
          <p className="px-8 pb-8 text-muted text-xs tracking-[0.3em] uppercase">Beyond the ordinary. Into the extraordinary.</p>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-xl" onClick={() => setSearchOpen(false)}>
          <div className="max-w-3xl mx-auto px-5 pt-28" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold">Search the collection</p>
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="hover:text-gold"><X size={24} /></button>
            </div>
            <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a car or brand — try “Ferrari” or “GT3”"
              className="w-full bg-transparent font-serif text-3xl md:text-5xl placeholder:text-muted/50 border-b border-gold/40 focus:border-gold outline-none py-4" />
            <div className="mt-6 space-y-1">
              {results.map((c) => (
                <button key={c.id} onClick={() => go(c.id)} className="w-full flex items-center gap-4 p-3 hover:bg-white/5 text-left transition">
                  <img src={c.image} alt="" className="w-20 h-12 object-cover" />
                  <span className="flex-1"><span className="block font-serif text-lg">{c.brand} {c.model}</span><span className="text-muted text-xs">{c.year} · {c.hp} hp · {c.priceLabel}</span></span>
                  <ArrowRight size={16} className="text-gold" />
                </button>
              ))}
              {q.trim() && results.length === 0 && <p className="text-muted py-4">No matches for “{q}”. Try a brand or model name.</p>}
              {!q.trim() && <p className="text-muted text-sm py-2">Popular: Revuelto · 911 GT3 RS · Spectre · Chiron Super Sport</p>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
