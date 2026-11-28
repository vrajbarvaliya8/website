import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, Plus, Trophy, GitCompareArrows } from 'lucide-react'
import { CARS, getCar } from '../data/cars.js'
import { useStore } from '../context/StoreContext.jsx'
import Reveal from '../components/Reveal.jsx'

const ROWS = [
  { label: 'Starting Price', get: (c) => c.priceLabel, num: (c) => c.priceUSD, better: 'low', fmt: (v) => `$${v.toLocaleString()}` },
  { label: 'Horsepower', get: (c) => `${c.hp} hp`, num: (c) => c.hp, better: 'high' },
  { label: 'Torque', get: (c) => `${c.torqueNm.toLocaleString()} Nm`, num: (c) => c.torqueNm, better: 'high' },
  { label: 'Top Speed', get: (c) => `${c.topSpeedKmh} km/h`, num: (c) => c.topSpeedKmh, better: 'high' },
  { label: '0–100 km/h', get: (c) => `${c.zeroTo100} s`, num: (c) => c.zeroTo100, better: 'low' },
  { label: 'Engine', get: (c) => c.engine },
  { label: 'Transmission', get: (c) => c.transmission },
  { label: 'Drivetrain', get: (c) => c.drivetrain },
  { label: 'Fuel Type', get: (c) => c.fuel },
  { label: 'Body Type', get: (c) => c.bodyType },
]

function Picker({ value, onChange, exclude }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-card border border-white/15 px-3 py-3 text-sm outline-none focus:border-gold">
      <option value="">Choose a car…</option>
      {CARS.filter((c) => !exclude.includes(c.id)).map((c) => (
        <option key={c.id} value={c.id}>{c.brand} {c.model} — {c.hp} hp</option>
      ))}
    </select>
  )
}

export default function Compare() {
  const { compare, removeFromCompare, toggleCompare, clearCompare } = useStore()
  const [slots, setSlots] = useState(['', '', ''])

  useEffect(() => {
    setSlots((prev) => {
      const next = [...prev]
      compare.forEach((id, i) => { if (i < 3) next[i] = id })
      return next
    })
  }, [compare])

  const chosen = slots.map((id) => (id ? getCar(id) : null)).filter(Boolean)
  const setSlot = (i, id) => {
    setSlots((p) => { const n = [...p]; n[i] = id; return n })
    if (id && !compare.includes(id)) toggleCompare(id)
  }

  const bestFor = (row) => {
    if (!row.num || chosen.length < 2) return null
    const vals = chosen.map(row.num)
    const best = row.better === 'high' ? Math.max(...vals) : Math.min(...vals)
    return chosen.map((c) => row.num(c) === best)
  }

  const bar = (row, car) => {
    if (!row.num) return null
    const max = Math.max(...chosen.map(row.num))
    const min = Math.min(...chosen.map(row.num))
    const pct = row.better === 'low' ? (max === min ? 100 : ((max - row.num(car)) / (max - min)) * 100 + 8) : (row.num(car) / max) * 100
    return <div className="h-1 bg-white/10 mt-2"><div className="h-full bg-gold transition-all" style={{ width: `${Math.max(6, Math.min(100, pct))}%` }} /></div>
  }

  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Head to Head</p>
        <h1 className="font-serif text-4xl md:text-6xl mt-3">COMPARE THE <span className="italic text-gold">GREATS.</span></h1>
        <p className="text-muted mt-3 max-w-xl">Pick two or three cars. The best figure in each row is crowned in gold — so the winner is obvious at a glance.</p>

        <div className="grid sm:grid-cols-3 gap-4 mt-10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="bg-coal border border-white/10 p-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-3">Car {i + 1} {i === 0 && '(required)'}</p>
              <Picker value={slots[i]} onChange={(id) => setSlot(i, id)} exclude={slots.filter((s, j) => j !== i && s)} />
              {slots[i] && (
                <button onClick={() => { setSlot(i, ''); removeFromCompare(slots[i]) }} className="text-xs text-muted hover:text-gold mt-3 flex items-center gap-1"><X size={13} /> Remove</button>
              )}
            </div>
          ))}
        </div>

        {chosen.length < 2 ? (
          <Reveal>
            <div className="border border-white/10 bg-coal py-20 text-center px-6 mt-10">
              <GitCompareArrows size={36} className="text-gold mx-auto" />
              <p className="font-serif text-2xl mt-4">Select at least two cars to compare.</p>
              <p className="text-muted text-sm mt-2">Use the pickers above, or add cars from any car card with the compare button.</p>
              <Link to="/explore" className="inline-block mt-6 bg-gold text-ink px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-bone transition">Browse Cars</Link>
            </div>
          </Reveal>
        ) : (
          <>
            <div className="flex justify-end mt-8">
              <button onClick={() => { clearCompare(); setSlots(['', '', '']) }} className="text-xs text-muted hover:text-gold flex items-center gap-1"><X size={13} /> Clear comparison</button>
            </div>
            {/* Car headers */}
            <div className={`grid gap-4 mt-4 ${chosen.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {chosen.map((c) => (
                <Link key={c.id} to={`/car/${c.id}`} className="group block">
                  <div className="overflow-hidden aspect-[16/10]"><img src={c.image} alt={`${c.brand} ${c.model}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-3">{c.brand} · {c.year}</p>
                  <p className="font-serif text-xl md:text-2xl group-hover:text-gold transition">{c.model}</p>
                  <p className="text-gold font-serif text-lg mt-1">{c.priceLabel}</p>
                </Link>
              ))}
            </div>
            {/* Table */}
            <div className="mt-8 border border-white/10 overflow-x-auto">
              {ROWS.map((row) => {
                const best = bestFor(row)
                return (
                  <div key={row.label} className={`grid ${chosen.length === 2 ? 'grid-cols-[140px_1fr_1fr]' : 'grid-cols-[140px_1fr_1fr_1fr]'} border-b border-white/5 last:border-0 min-w-[560px]`}>
                    <div className="bg-coal px-4 py-4 text-[11px] tracking-[0.2em] uppercase text-muted flex items-center">{row.label}</div>
                    {chosen.map((c, i) => (
                      <div key={c.id} className={`px-4 py-4 text-sm ${best && best[i] ? 'bg-gold/10' : ''}`}>
                        <span className="flex items-center gap-2 flex-wrap">
                          {row.get(c)}
                          {best && best[i] && <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-widest uppercase text-gold border border-gold/50 px-2 py-0.5"><Trophy size={10} /> Best</span>}
                        </span>
                        {row.num && ['Horsepower', 'Top Speed', '0–100 km/h'].includes(row.label) && bar(row, c)}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
            <p className="text-muted text-xs mt-4 flex items-center gap-2"><Plus size={12} className="text-gold" /> Add a third car above to settle the argument properly.</p>
          </>
        )}
      </div>
    </div>
  )
}
