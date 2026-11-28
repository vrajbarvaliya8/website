import { Link } from 'react-router-dom'
import { ArrowRight, Gem, Compass, Handshake, Leaf } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'

const VALUES = [
  { icon: Gem, t: 'Curation over volume', d: 'We list twenty-four cars, not twenty-four thousand. Every one earned its place — for engineering, beauty or sheer presence.' },
  { icon: Compass, t: 'Editorial, not advertising', d: 'We write about cars the way a magazine would: honestly, beautifully, and with the numbers checked against the manufacturers’ own figures.' },
  { icon: Handshake, t: 'Collector-first', d: 'No pressure, no pop-ups chasing you. Save what you love, compare it calmly, and enquire only when you are ready.' },
  { icon: Leaf, t: 'The electric future, embraced', d: 'From the silent Spectre to the 1,914 hp Nevera, we believe electricity is the next great chapter — not the end of the story.' },
]
const TIMELINE = [
  { y: '2019', t: 'The idea', d: 'A notebook, a camera and a question: why does no car website feel like the cars themselves?' },
  { y: '2021', t: 'First collection', d: 'Twelve cars, photographed properly and specced honestly. Readers stayed for hours.' },
  { y: '2023', t: 'The garage', d: 'Dream Garage launches — collectors begin building private collections on VELOCITY.' },
  { y: '2026', t: 'Today', d: 'Twenty-four masterpieces, thirty marques, and one belief: beyond the ordinary, into the extraordinary.' },
]

export default function About() {
  return (
    <div className="pb-24">
      <section className="relative pt-40 pb-24 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2000&auto=format&fit=crop" alt="Sports car at night" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase">About Velocity</p>
          <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-[1.02] max-w-3xl">BEYOND THE ORDINARY.<br /><span className="italic text-gold">INTO THE EXTRAORDINARY.</span></h1>
          <p className="text-muted text-lg max-w-2xl mt-6 leading-relaxed">VELOCITY is a love letter to the automobile — a discovery platform for the machines that make hearts race, built for collectors, enthusiasts and the incurably curious.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-start">
        <Reveal>
          <h2 className="font-serif text-3xl md:text-4xl leading-snug">We started VELOCITY because car websites had forgotten the cars.</h2>
          <p className="text-muted leading-relaxed mt-5">Too many listings, too little soul. We wanted a place where a Rolls-Royce Spectre is presented with the reverence it deserves, where a GT3 RS is judged on its 9,000 rpm flat-six — and where finding your next car feels like opening a beautiful magazine, not filling in a form.</p>
          <p className="text-muted leading-relaxed mt-4">So we built it: a small, fiercely curated collection, real specifications, real photography, and tools — the Dream Garage, head-to-head comparison — that respect how collectors actually think.</p>
          <p className="font-serif italic text-xl text-gold mt-6">“Engineered to make hearts race.”</p>
        </Reveal>
        <Reveal delay={0.1}>
          <img src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop" alt="Car interior dashboard" className="w-full aspect-[4/3] object-cover" />
          <p className="text-muted text-xs tracking-widest uppercase mt-3">Inside the collection — craft, light and detail.</p>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-24">
        <Reveal><h2 className="font-serif text-3xl md:text-5xl">WHAT WE STAND FOR</h2></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {VALUES.map((v) => (
            <Reveal key={v.t}>
              <div className="bg-coal border border-white/5 p-7 h-full">
                <v.icon size={22} className="text-gold" />
                <h3 className="font-serif text-xl mt-4">{v.t}</h3>
                <p className="text-muted text-sm leading-relaxed mt-2">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-24 grid md:grid-cols-[200px_1fr] gap-10">
        <Reveal><h2 className="font-serif text-3xl md:text-4xl">OUR<br />STORY</h2></Reveal>
        <div className="space-y-0">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.y}>
              <div className={`flex gap-6 pb-8 ${i < TIMELINE.length - 1 ? 'border-l border-gold/30 ml-3 pl-8 relative' : 'ml-3 pl-8 relative'}`}>
                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 bg-gold rounded-full" />
                <span className="font-serif text-2xl text-gold w-16 shrink-0">{t.y}</span>
                <div><h3 className="font-serif text-xl">{t.t}</h3><p className="text-muted text-sm leading-relaxed mt-1">{t.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-coal border-y border-white/5 mt-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[['24', 'Cars in the collection'], ['30+', 'Marques represented'], ['1,914 hp', 'Most powerful car'], ['480 km/h', 'Fastest top speed']].map(([n, l]) => (
            <div key={l}><p className="font-serif text-4xl text-gold">{n}</p><p className="text-muted text-[11px] tracking-[0.25em] uppercase mt-2">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20 text-center">
        <Reveal>
          <h2 className="font-serif text-4xl md:text-5xl">COME AND SEE THEM.</h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">Our showroom is open six days a week. Coffee is on us; the cars speak for themselves.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 mt-8 bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition">Visit or Contact Us <ArrowRight size={15} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
