import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { NAV } from '../data'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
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

  const go = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (!el) return
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className={`header ${solid ? 'is-solid' : ''}`}>
        <div className="header__inner">
          <button className="brand" onClick={() => go('#top')}>
            <span className="brand__mark">
              <span>g</span>
              <span>m</span>
            </span>
            <span className="brand__word">
              glowby<em>mev</em>
            </span>
          </button>

          <nav className="header__nav">
            {NAV.map((item) => (
              <button key={item.href} onClick={() => go(item.href)} className="navlink">
                {item.label}
              </button>
            ))}
          </nav>

          <div className="header__actions">
            <a href="tel:+94770000000" className="header__phone">
              +94 77 000 0000
            </a>
            <button className="btn btn--ink header__cta" onClick={() => go('#booking')}>
              Book Now
            </button>
            <button
              className={`burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="mobile-menu__nav">
              {NAV.map((item, i) => (
                <motion.button
                  key={item.href}
                  onClick={() => go(item.href)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.5 }}
                >
                  <span>0{i + 1}</span>
                  {item.label}
                </motion.button>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button className="btn btn--ink" onClick={() => go('#booking')}>
                Book an appointment
              </button>
              <div>
                <p>42 Rosmead Place, Colombo 07</p>
                <p>hello@glowbymev.lk · +94 77 000 0000</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
