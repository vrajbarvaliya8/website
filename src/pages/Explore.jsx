import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, SearchX } from 'lucide-react'
import { CARS, BRANDS, CATEGORIES, BODY_TYPES, FUELS } from '../data/cars.js'
import CarCard from '../components/CarCard.jsx'

const SORTS = [
  { v: 'featured', l: 'Featured' },
  { v: 'newest', l: 'Newest' },
  { v: 'price-asc', l: 'Price: Low to High' },
  { v: 'price-desc', l: 'Price: High to Low' },
  { v: 'hp', l: 'Highest Horsepower' },
]
const TRANSMISSIONS = ['Automatic', 'Dual-clutch', 'Single-speed', 'Manual']
const YEARS = [2025, 2024]

export default function Explore() {
  const [params] = useSearchParams()
  const [q, setQ] = useState('')
  const [brands, setBrands] = useState([])
  const [category, setCategory] = useState('All')
  const [body, setBody] = useState('All')
  const [fuel, setFuel] = useState('All')
  const [trans, setTrans] = useState('All')
  const [year, setYear] = useState('All')
  const [minHp, setMinHp] = useState(0)
  const [maxPrice, setMaxPrice] = useState(4000000)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    const b = params.get('brand')
    if (b) setBrands([b])
  }, [params])

  const toggleBrand = (b) => setBrands((p) => p.includes(b) ? p.filter((x) => x !== b) : [...p, b])

  const results = useMemo(() => {
    let list = CARS.filter((c) => {
      if (q.trim() && !`${c.brand} ${c.model} ${c.engine}`.toLowerCase().includes(q.trim().toLowerCase())) return false
      if (brands.length && !brands.includes(c.brand)) return false
      if (category !== 'All' && c.category !== category) return false
      if (body !== 'All' && c.bodyType !== body) return false
      if (fuel !== 'All' && c.fuel !== fuel) return false
      if (trans !== 'All' && !c.transmission.toLowerCase().includes(trans.toLowerCase().replace('automatic', 'automatic').replace('dual-clutch', 'dual-clutch'))) return false
      if (year !== 'All' && c.year !== Number(year)) return false
      if (c.hp < minHp) return false
      if (c.priceUSD > maxPrice) return false
      return true
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceUSD - b.priceUSD)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceUSD - a.priceUSD)
    if (sort === 'hp') list = [...list].sort((a, b) => b.hp - a.hp)
    if (sort === 'newest') list = [...list].sort((a, b) => b.year - a.year || b.priceUSD - a.priceUSD)
    return list
  }, [q, brands, category, body, fuel, trans, year, minHp, maxPrice, sort])

  const clearAll = () => { setQ(''); setBrands([]); setCategory('All'); setBody('All'); setFuel('All'); setTrans('All'); setYear('All'); setMinHp(0); setMaxPrice(4000000); setSort('featured') }
  const activeCount = brands.length + (category !== 'All') + (body !== 'All') + (fuel !== 'All') + (trans !== 'All') + (year !== 'All') + (minHp > 0) + (maxPrice < 4000000)

  const selectCls = 'w-full bg-card border border-white/10 px-3 py-2.5 text-sm outline-none focus:border-gold'

  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Explore the Collection</p>
        <h1 className="font-serif text-4xl md:text-6xl mt-3">FIND YOUR <span className="italic text-gold">MACHINE.</span></h1>
        <p className="text-muted mt-3 max-w-xl">Search, filter and sort all {CARS.length} cars in the collection. Every filter works — try combining brand, power and price.</p>

        {/* Search + sort */}
        <div className="flex flex-col md:flex-row gap-3 mt-9">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by model, brand or engine…"
              className="w-full bg-card border border-white/10 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-gold placeholder:text-muted" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-card border border-white/10 px-4 py-3.5 text-sm outline-none focus:border-gold md:w-64">
            {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
          </select>
          <button onClick={() => setFiltersOpen(!filtersOpen)} className="lg:hidden flex items-center justify-center gap-2 border border-white/15 px-5 py-3.5 text-xs tracking-[0.2em] uppercase">
            <SlidersHorizontal size={15} /> Filters {activeCount > 0 && <span className="bg-gold text-ink rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">{activeCount}</span>}
          </button>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8 mt-8 items-start">
          {/* Filters */}
          <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block bg-coal border border-white/5 p-5 lg:sticky lg:top-24`}>
            <div className="flex items-center justify-between">
              <p className="text-[11px] tracking-[0.3em] uppercase text-gold">Filters</p>
              {activeCount > 0 && <button onClick={clearAll} className="text-xs text-muted hover:text-gold flex items-center gap-1"><X size={13} /> Clear all</button>}
            </div>

            <p className="text-xs tracking-widest uppercase text-silver mt-6 mb-3">Brand</p>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {BRANDS.map((b) => (
                <label key={b} className="flex items-center gap-2.5 text-sm text-bone/85 cursor-pointer hover:text-gold">
                  <input type="checkbox" checked={brands.includes(b)} onChange={() => toggleBrand(b)} className="accent-[#C7A46A] w-4 h-4" />
                  {b} <span className="text-muted text-xs ml-auto">{CARS.filter((c) => c.brand === b).length}</span>
                </label>
              ))}
            </div>

            <p className="text-xs tracking-widest uppercase text-silver mt-6 mb-2">Max price — ${(maxPrice / 1000000).toFixed(2)}M</p>
            <input type="range" min={60000} max={4000000} step={10000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-[11px] text-muted"><span>$60k</span><span>$4.0M</span></div>

            <p className="text-xs tracking-widest uppercase text-silver mt-6 mb-2">Min horsepower — {minHp} hp</p>
            <input type="range" min={0} max={1900} step={50} value={minHp} onChange={(e) => setMinHp(Number(e.target.value))} className="w-full" />

            <div className="space-y-4 mt-6">
              <div><p className="text-xs tracking-widest uppercase text-silver mb-2">Category</p>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
                  <option>All</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select></div>
              <div><p className="text-xs tracking-widest uppercase text-silver mb-2">Body type</p>
                <select value={body} onChange={(e) => setBody(e.target.value)} className={selectCls}>
                  <option>All</option>{BODY_TYPES.map((c) => <option key={c}>{c}</option>)}
                </select></div>
              <div><p className="text-xs tracking-widest uppercase text-silver mb-2">Fuel type</p>
                <select value={fuel} onChange={(e) => setFuel(e.target.value)} className={selectCls}>
                  <option>All</option>{FUELS.map((c) => <option key={c}>{c}</option>)}
                </select></div>
              <div><p className="text-xs tracking-widest uppercase text-silver mb-2">Transmission</p>
                <select value={trans} onChange={(e) => setTrans(e.target.value)} className={selectCls}>
                  <option>All</option>{TRANSMISSIONS.map((c) => <option key={c}>{c}</option>)}
                </select></div>
              <div><p className="text-xs tracking-widest uppercase text-silver mb-2">Model year</p>
                <select value={year} onChange={(e) => setYear(e.target.value)} className={selectCls}>
                  <option>All</option>{YEARS.map((y) => <option key={y}>{y}</option>)}
                </select></div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            <p className="text-muted text-sm mb-5"><span className="text-bone font-semibold">{results.length}</span> {results.length === 1 ? 'car' : 'cars'} found</p>
            {results.length === 0 ? (
              <div className="border border-white/10 bg-coal py-20 text-center px-6">
                <SearchX size={36} className="text-gold mx-auto" />
                <p className="font-serif text-2xl mt-4">No cars match those filters.</p>
                <p className="text-muted text-sm mt-2">Loosen the price or power limits, or clear the filters to see the full collection.</p>
                <button onClick={clearAll} className="mt-6 bg-gold text-ink px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-bone transition">Clear Filters</button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {results.map((car) => <CarCard key={car.id} car={car} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
