import { useLenis } from 'lenis/react'
import { IMG } from '../data'

const INCLUDES = ['Private bridal suite', 'Trial & mood board', 'On-location styling', 'Morning touch-up kit']

export default function Bridal() {
  const lenis = useLenis()
  const go = () => {
    const el = document.querySelector('#booking')
    if (!el) return
    if (lenis) lenis.scrollTo(el, { duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="bridal" className="bridal">
      <div className="bridal__media">
        <img src={IMG.bridal} alt="Bridal styling at glowbymev" data-parallax="12" />
        <div className="bridal__veil" />
      </div>

      <div className="shell bridal__inner">
        <div className="bridal__content">
          <p className="eyebrow eyebrow--light" data-reveal><span className="dot" /> Bridal by mev</p>
          <h2 className="display display--light bridal__title" data-reveal>
            The morning you <em>remember</em> forever.
          </h2>
          <p className="bridal__lead" data-reveal>
            A held breath, a quiet room, and a version of you that feels entirely your own. Our
            bridal service spans trial, wedding morning and the small hours after — with a calm team
            who has done this many times before.
          </p>

          <ul className="bridal__includes" data-reveal-group>
            {INCLUDES.map((item) => (
              <li key={item} data-reveal-item>
                <span>✳</span> {item}
              </li>
            ))}
          </ul>

          <div className="bridal__actions" data-reveal>
            <button className="btn btn--light" onClick={go}>
              Enquire about bridal
            </button>
            <span className="bridal__note">Booking 2026 dates now</span>
          </div>
        </div>

        <div className="bridal__badge" data-reveal>
          <span className="bridal__badge-num">2026</span>
          <span className="bridal__badge-text">wedding season<br />now taking bookings</span>
        </div>
      </div>
    </section>
  )
}
