import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOOKS } from '../data'

export default function Portfolio() {
  const [active, setActive] = useState(null)

  return (
    <section id="portfolio" className="portfolio section">
      <div className="shell">
        <div className="portfolio__head">
          <div>
            <p className="eyebrow" data-reveal><span className="dot" /> The Portfolio</p>
            <h2 className="display" data-reveal>
              Recent <em>faces,</em> real light.
            </h2>
          </div>
          <a
            className="portfolio__follow"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            data-reveal
           
          >
            Follow the work <span>@glowbymev</span>
          </a>
        </div>

        <div className="portfolio__grid" data-reveal-group>
          {LOOKS.map((look, i) => (
            <button
              key={look.label}
              className={`look ${look.tall ? 'look--tall' : ''}`}
              onClick={() => setActive(look)}
              data-reveal-item
             
            >
              <img src={look.src} alt={look.label} loading="lazy" />
              <span className="look__overlay">
                <span className="look__label">{look.label}</span>
                <span className="look__num">0{i + 1}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              src={active.src}
              alt={active.label}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="lightbox__label">{active.label}</span>
            <button className="lightbox__close" aria-label="Close" onClick={() => setActive(null)}>
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
