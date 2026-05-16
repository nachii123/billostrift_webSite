import { useEffect, useState } from 'react'
import { Heart, Menu, ShoppingBag, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { navItems } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-bar border-b border-[rgba(201,169,158,0.20)] shadow-[0_8px_28px_rgba(28,20,16,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="luxury-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="font-display font-semibold text-[1.05rem] tracking-[0.12em] text-[#1c1410] transition-opacity duration-300 hover:opacity-70"
          >
            billo&apos;STHRIFT
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-[0.78rem] font-medium tracking-[0.06em] text-[#1c1410]/65 transition-colors duration-300 hover:text-[#1c1410]"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop icons */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <IconButton href="#wishlist" label="Wishlist">
              <Heart size={15} />
            </IconButton>
            <IconButton href="#cart" label="Cart">
              <ShoppingBag size={15} />
            </IconButton>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,169,158,0.30)] bg-[#fefcfa]/75 text-[#1c1410] shadow-sm transition-transform duration-300 hover:scale-105 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[rgba(201,169,158,0.18)] bg-[rgba(253,248,244,0.97)] backdrop-blur-xl lg:hidden"
          >
            <div className="luxury-shell py-5">
              <nav className="grid gap-2.5" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-[18px] border border-[rgba(201,169,158,0.18)] bg-white/75 px-5 py-4 text-[0.78rem] font-medium text-[#1c1410]/75 transition-colors duration-200 hover:border-[rgba(201,169,158,0.40)] hover:text-[#c9a99e]"
                  >
                    <span>{item}</span>
                    <span className="text-[#c9a99e]/60 text-xs">→</span>
                  </a>
                ))}
              </nav>
              <div className="mt-4 flex gap-2.5">
                <IconButton href="#wishlist" label="Wishlist">
                  <Heart size={15} />
                </IconButton>
                <IconButton href="#cart" label="Cart">
                  <ShoppingBag size={15} />
                </IconButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function IconButton({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,169,158,0.25)] bg-[#fefcfa]/80 text-[#a08878] transition-all duration-300 hover:scale-110 hover:border-[rgba(201,169,158,0.50)] hover:text-[#c9a99e]"
    >
      {children}
    </a>
  )
}
