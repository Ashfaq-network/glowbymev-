import { motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { IMG } from '../data'

const line = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 1.1, delay: 1.95 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const lenis = useLenis()
  const go = (href) => {
    const el = document.querySelector(href)
    if (!el) return
    if (lenis) lenis.scrollTo(el, { duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="top" className="hero">
      <div className="hero__media">
        <img src={IMG.hero} alt="Styling at glowbymev" data-parallax="9" />
        <div className="hero__veil" />
      </div>

      <div className="hero__content shell">
        <motion.p
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <span className="dot" /> Colombo · Hair &amp; Makeup Atelier · Est. 2012
        </motion.p>

        <h1 className="hero__title">
          <span className="line-mask">
            <motion.span custom={0} variants={line} initial="hidden" animate="show">
              Where beauty
            </motion.span>
          </span>
          <span className="line-mask">
            <motion.span custom={1} variants={line} initial="hidden" animate="show">
              becomes <em>art.</em>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.35, duration: 0.9 }}
        >
          A quiet studio for hair, skin and self. We design looks that feel like you on your most
          luminous day — crafted one face, one story at a time.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.9 }}
        >
          <button className="btn btn--light" onClick={() => go('#booking')}>
            Reserve your chair
          </button>
          <button className="btn btn--ghost" onClick={() => go('#services')}>
            View services
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero__seal"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="seal-spin">
          <defs>
            <path id="sealPath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
          </defs>
          <text>
            <textPath href="#sealPath" startOffset="0">
              HAIR · MAKEUP · BEAUTY · GLOW BY MEV ·
            </textPath>
          </text>
        </svg>
        <span className="hero__seal-center">gm</span>
      </motion.div>

      <motion.div
        className="hero__meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
      >
        <div className="hero__meta-item">
          <span className="hero__meta-k">Visit</span>
          <span>42 Rosmead Place, Colombo 07</span>
        </div>
        <div className="hero__meta-item">
          <span className="hero__meta-k">Hours</span>
          <span>Tue – Sun · 9.00 – 19.00</span>
        </div>
        <button className="hero__scroll" onClick={() => go('#about')} aria-label="Scroll down">
          <span>Scroll</span>
          <i />
        </button>
      </motion.div>
    </section>
  )
}
