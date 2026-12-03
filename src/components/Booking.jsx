import { useState } from 'react'
import { SERVICES } from '../data'

export default function Booking() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="booking" className="booking section">
      <div className="shell booking__grid">
        <div className="booking__intro">
          <p className="eyebrow" data-reveal><span className="dot" /> Appointments</p>
          <h2 className="display booking__title" data-reveal>
            Reserve your <em>chair.</em>
          </h2>
          <p className="booking__lead" data-reveal>
            Tell us a little about what you have in mind and we will be in touch within one business
            day to confirm your time. Appointments are by request.
          </p>

          <div className="booking__details" data-reveal-group>
            <div data-reveal-item>
              <span className="booking__k">Visit</span>
              <p>42 Rosmead Place<br />Colombo 07, Sri Lanka</p>
            </div>
            <div data-reveal-item>
              <span className="booking__k">Hours</span>
              <p>Tuesday – Sunday<br />9.00 – 19.00 · Monday by request</p>
            </div>
            <div data-reveal-item>
              <span className="booking__k">Contact</span>
              <p>
                <a href="tel:+94770000000">+94 77 000 0000</a><br />
                <a href="mailto:hello@glowbymev.lk">hello@glowbymev.lk</a>
              </p>
            </div>
          </div>
        </div>

        <div className="booking__panel" data-reveal>
          {sent ? (
            <div className="booking__success">
              <span className="booking__success-mark">✳</span>
              <h3 className="display">Your request is with us.</h3>
              <p>Thank you — we will be in touch within one business day to confirm your appointment.</p>
              <button className="btn btn--ink" onClick={() => setSent(false)}>
                Send another request
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form__row">
                <label className="field">
                  <span>Full name</span>
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label className="field">
                  <span>Phone / WhatsApp</span>
                  <input type="tel" name="phone" placeholder="+94 —" required />
                </label>
              </div>
              <label className="field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@email.com" required />
              </label>
              <div className="form__row">
                <label className="field">
                  <span>Service</span>
                  <select name="service" defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Bridal Enquiry">Bridal Enquiry</option>
                  </select>
                </label>
                <label className="field">
                  <span>Preferred date</span>
                  <input type="date" name="date" />
                </label>
              </div>
              <label className="field">
                <span>Anything we should know?</span>
                <textarea name="message" rows="3" placeholder="The look, the occasion, the feeling…" />
              </label>
              <button type="submit" className="btn btn--ink form__submit">
                Send request <span>↗</span>
              </button>
              <p className="form__note">A small deposit confirms your booking. We will share details by WhatsApp.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
