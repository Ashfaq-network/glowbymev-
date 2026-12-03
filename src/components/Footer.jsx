import { useLenis } from 'lenis/react'
import { NAV } from '../data'

export default function Footer() {
  const lenis = useLenis()
  const year = new Date().getFullYear()
  const go = (href) => {
    const el = document.querySelector(href)
    if (!el) return
    if (lenis) lenis.scrollTo(el, { duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__wordmark">glow by <em>mev</em></span>
            <p>Hair · Makeup · Beauty. A quiet atelier in Colombo, by appointment only.</p>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <span className="footer__k">Explore</span>
              {NAV.map((n) => (
                <button key={n.href} onClick={() => go(n.href)}>{n.label}</button>
              ))}
              <button onClick={() => go('#booking')}>Appointments</button>
            </div>

            <div className="footer__col">
              <span className="footer__k">Studio</span>
              <p>42 Rosmead Place<br />Colombo 07, Sri Lanka</p>
              <a href="tel:+94770000000">+94 77 000 0000</a>
              <a href="mailto:hello@glowbymev.lk">hello@glowbymev.lk</a>
            </div>

            <div className="footer__col">
              <span className="footer__k">Follow</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook ↗</a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok ↗</a>
              <a href="https://wa.me/94770000000" target="_blank" rel="noreferrer">WhatsApp ↗</a>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          <span>glowby<em>mev</em></span>
        </div>

        <div className="footer__bottom">
          <span>© {year} glowbymev. All rights reserved.</span>
          <span>Colombo · Sri Lanka</span>
          <span>Made with care</span>
        </div>
      </div>
    </footer>
  )
}
