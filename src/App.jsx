import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { useStore } from './context/StoreContext.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import Brands from './pages/Brands.jsx'
import CarDetail from './pages/CarDetail.jsx'
import Compare from './pages/Compare.jsx'
import Garage from './pages/Garage.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname, search])
  return null
}

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()
  const { toast } = useStore()
  return (
    <div className="min-h-screen bg-ink text-bone antialiased overflow-x-hidden">
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/explore" element={<Page><Explore /></Page>} />
          <Route path="/brands" element={<Page><Brands /></Page>} />
          <Route path="/car/:id" element={<Page><CarDetail /></Page>} />
          <Route path="/compare" element={<Page><Compare /></Page>} />
          <Route path="/garage" element={<Page><Garage /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="*" element={<Page><Home /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] bg-gold text-ink text-sm font-medium px-5 py-3 shadow-2xl whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  )
}
