import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <footer className="bg-coal border-t border-white/5 mt-0">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl tracking-[0.25em]">VELOCITY</p>
          <p className="text-gold text-[10px] tracking-[0.4em] uppercase mt-2">Beyond the ordinary. Into the extraordinary.</p>
          <p className="text-muted text-sm leading-relaxed mt-5 max-w-md">
            A curated collection of the world’s most beautiful, powerful and luxurious automobiles — chosen for collectors, enthusiasts and everyone who believes a car can be art.
          </p>
          <div className="mt-6">
            <p className="text-[11px] tracking-[0.3em] uppercase text-silver mb-3">Join the private list</p>
            {done ? (
              <p className="flex items-center gap-2 text-gold text-sm"><Check size={16} /> You’re on the list. Welcome to VELOCITY.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setDone(true) }} className="flex max-w-sm">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
                  className="flex-1 bg-ink border border-white/15 px-4 py-3 text-sm outline-none focus:border-gold min-w-0" />
                <button className="bg-gold text-ink px-5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-bone transition">Join</button>
              </form>
            )}
          </div>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-4">Explore</p>
          <ul className="space-y-3 text-sm text-muted">
            <li><Link to="/explore" className="hover:text-bone transition">All Cars</Link></li>
            <li><Link to="/brands" className="hover:text-bone transition">Brands</Link></li>
            <li><Link to="/garage" className="hover:text-bone transition">Dream Garage</Link></li>
            <li><Link to="/compare" className="hover:text-bone transition">Compare Cars</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-4">Company</p>
          <ul className="space-y-3 text-sm text-muted">
            <li><Link to="/about" className="hover:text-bone transition">About VELOCITY</Link></li>
            <li><Link to="/contact" className="hover:text-bone transition">Contact &amp; Showroom</Link></li>
            <li><Link to="/" className="hover:text-bone transition">Home</Link></li>
          </ul>
          <p className="text-muted text-xs leading-relaxed mt-6">Velocity House, 1 Grand Avenue<br />Mon–Sat, 9:00–19:00</p>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-muted text-xs tracking-wider">
        © {new Date().getFullYear()} VELOCITY. All rights reserved. Prices are indicative starting prices in USD.
      </div>
    </footer>
  )
}
