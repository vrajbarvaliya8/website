import { useState } from 'react'
import { MapPin, Clock, Phone, Mail, Check, Send } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'

const inputCls = 'w-full bg-card border border-white/15 px-4 py-3.5 text-sm outline-none focus:border-gold placeholder:text-muted'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General enquiry', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) errs.message = 'Please tell us a little more (at least 10 characters).'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="text-gold text-[11px] tracking-[0.4em] uppercase">Contact</p>
        <h1 className="font-serif text-4xl md:text-6xl mt-3">LET’S TALK <span className="italic text-gold">CARS.</span></h1>
        <p className="text-muted mt-3 max-w-xl">Enquiries, private viewings, trade-ins or simply a conversation about the collection — our concierge replies within one working day.</p>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10 mt-12 items-start">
          <Reveal>
            {sent ? (
              <div className="bg-coal border border-gold/40 p-10 text-center">
                <Check size={44} className="text-gold mx-auto" />
                <h2 className="font-serif text-3xl mt-5">Message received.</h2>
                <p className="text-muted mt-3 max-w-md mx-auto leading-relaxed">Thank you, {form.name.split(' ')[0]}. Your message about “{form.subject}” is with our concierge — expect a reply at {form.email} within one working day.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: 'General enquiry', message: '' }) }} className="mt-7 border border-white/20 px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition">Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="bg-coal border border-white/10 p-7 md:p-9 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] tracking-[0.25em] uppercase text-muted mb-2">Full name *</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={inputCls} />
                    {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[0.25em] uppercase text-muted mb-2">Email *</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className={inputCls} />
                    {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.25em] uppercase text-muted mb-2">Subject</label>
                  <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputCls}>
                    <option>General enquiry</option>
                    <option>Private viewing</option>
                    <option>Purchase enquiry</option>
                    <option>Trade-in / part exchange</option>
                    <option>Press &amp; partnerships</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.25em] uppercase text-muted mb-2">Message *</label>
                  <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you’re looking for…" className={`${inputCls} resize-none`} />
                  {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                </div>
                <button className="bg-gold text-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-bone transition flex items-center gap-2">Send Message <Send size={14} /></button>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-coal border border-white/10 p-7 space-y-7">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-4">The Showroom</p>
                <p className="flex gap-3 text-sm leading-relaxed"><MapPin size={17} className="text-gold shrink-0 mt-0.5" /> Velocity House, 1 Grand Avenue<br />Mayfair, London W1</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-4">Hours</p>
                <p className="flex gap-3 text-sm leading-relaxed"><Clock size={17} className="text-gold shrink-0 mt-0.5" /> Monday – Saturday<br />9:00 – 19:00<br />Sunday — private viewings only</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-4">Reach Us</p>
                <p className="flex gap-3 text-sm"><Phone size={17} className="text-gold shrink-0" /> +44 20 7946 0000</p>
                <p className="flex gap-3 text-sm mt-2"><Mail size={17} className="text-gold shrink-0" /> concierge@velocity.example</p>
              </div>
              <p className="text-muted text-xs leading-relaxed border-t border-white/10 pt-5">Private viewings are available outside hours by appointment. Tell us the car, and we will have it waiting — charged, polished and warm.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
