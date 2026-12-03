import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useLenis } from 'lenis/react'
import { SERVICES } from '../data'

export default function Services() {
  const [active, setActive] = useState(null)
  const wrapRef = useRef(null)
  const previewRef = useRef(null)
  const xTo = useRef(null)
  const yTo = useRef(null)
  const lenis = useLenis()

  const handleMove = (e) => {
    const wrap = wrapRef.current
    const preview = previewRef.current
    if (!wrap || !preview) return
    if (!xTo.current) {
      xTo.current = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3' })
      yTo.current = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3' })
    }
    const rect = wrap.getBoundingClientRect()
    xTo.current(e.clientX - rect.left)
    yTo.current(e.clientY - rect.top)
  }

  const book = () => {
    const el = document.querySelector('#booking')
    if (!el) return
    if (lenis) lenis.scrollTo(el, { duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="services section section--dark">
      <div className="shell">
        <div className="services__head">
          <div>
            <p className="eyebrow eyebrow--light" data-reveal><span className="dot" /> The Menu</p>
            <h2 className="display display--light" data-reveal>
              Services, <em>quietly</em> perfected.
            </h2>
          </div>
          <p className="services__intro" data-reveal>
            Each service begins with a conversation and ends with a look built around you. Every
            price is a starting point — your final quote is confirmed at consultation.
          </p>
        </div>

        <div
          className="services__list"
          ref={wrapRef}
          onMouseMove={handleMove}
          onMouseLeave={() => setActive(null)}
          data-reveal-group
        >
          {SERVICES.map((s) => (
            <button
              key={s.title}
              className={`service ${active === s.title ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(s.title)}
              onFocus={() => setActive(s.title)}
              onClick={book}
              data-reveal-item
             
            >
              <span className="service__index">{s.index}</span>
              <span className="service__main">
                <span className="service__title">{s.title}</span>
                <span className="service__tag">{s.tag}</span>
              </span>
              <span className="service__copy">{s.copy}</span>
              <span className="service__price">{s.price}</span>
              <span className="service__arrow">↗</span>
            </button>
          ))}

          <div className="services__preview" ref={previewRef} aria-hidden="true">
            {SERVICES.map((s) => (
              <img
                key={s.title}
                src={s.image}
                alt=""
                className={active === s.title ? 'is-visible' : ''}
              />
            ))}
          </div>
        </div>

        <div className="services__foot" data-reveal>
          <p>Also available: group bookings, on-location bridal, and private evening appointments.</p>
          <button className="btn btn--light" onClick={book}>
            Book a consultation
          </button>
        </div>
      </div>
    </section>
  )
}
