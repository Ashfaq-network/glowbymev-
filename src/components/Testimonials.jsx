import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TESTIMONIALS } from '../data'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 7000)
    return () => clearInterval(t)
  }, [paused])

  const t = TESTIMONIALS[i]
  const next = () => setI((v) => (v + 1) % TESTIMONIALS.length)
  const prev = () => setI((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section
      className="quotes section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="shell quotes__inner">
        <span className="quotes__mark" aria-hidden="true">“</span>

        <div className="quotes__stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="quotes__text">{t.quote}</p>
              <footer className="quotes__by">
                <span className="quotes__name">{t.name}</span>
                <span className="quotes__role">{t.role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="quotes__controls">
          <button onClick={prev} aria-label="Previous">←</button>
          <div className="quotes__dots">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                className={idx === i ? 'is-active' : ''}
                onClick={() => setI(idx)}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>
          <button onClick={next} aria-label="Next">→</button>
        </div>
      </div>
    </section>
  )
}
