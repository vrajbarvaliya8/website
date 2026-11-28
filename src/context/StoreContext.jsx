import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)

function load(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key))
    return Array.isArray(v) ? v : fallback
  } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => load('velocity-wishlist', []))
  const [compare, setCompare] = useState(() => load('velocity-compare', []))
  const [toast, setToast] = useState(null)

  useEffect(() => { localStorage.setItem('velocity-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => { localStorage.setItem('velocity-compare', JSON.stringify(compare)) }, [compare])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const has = prev.includes(id)
      setToast(has ? 'Removed from your Dream Garage' : 'Added to your Dream Garage')
      return has ? prev.filter((x) => x !== id) : [...prev, id]
    })
  }
  const toggleCompare = (id) => {
    setCompare((prev) => {
      if (prev.includes(id)) { setToast('Removed from comparison'); return prev.filter((x) => x !== id) }
      if (prev.length >= 3) { setToast('Compare holds up to 3 cars — remove one first'); return prev }
      setToast('Added to comparison')
      return [...prev, id]
    })
  }
  const removeFromCompare = (id) => setCompare((p) => p.filter((x) => x !== id))
  const clearCompare = () => setCompare([])

  const value = useMemo(() => ({
    wishlist, compare, toast, toggleWishlist, toggleCompare, removeFromCompare, clearCompare,
    isWishlisted: (id) => wishlist.includes(id),
    isCompared: (id) => compare.includes(id),
  }), [wishlist, compare, toast])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
