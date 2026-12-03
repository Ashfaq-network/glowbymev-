import { STATS, IMG } from '../data'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="shell about__grid">
        <div className="about__visual" data-reveal>
          <div className="about__frame">
            <img src={IMG.about} alt="Inside the glowbymev atelier" data-scale-in />
          </div>
          <div className="about__chip">
            <span className="about__chip-num">gm</span>
            <span>Beauty,<br />considered.</span>
          </div>
          <span className="about__vertical">the atelier · colombo</span>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal><span className="dot" /> The Atelier</p>
          <h2 className="display about__title" data-reveal>
            Beauty that feels <em>like you —</em> only more luminous.
          </h2>
          <div className="about__body" data-reveal-group>
            <p data-reveal-item>
              glowbymev is a small, sunlit studio tucked away in Colombo 07, where hair, makeup
              and skin are treated as a single, quiet craft. No rush, no trend for trend's sake — just
              an unhurried eye for what suits you.
            </p>
            <p data-reveal-item>
              We work by appointment only, so every chair gets its own time. From a first colour
              consultation to a wedding morning, the experience is warm, personal and entirely yours.
            </p>
          </div>

          <div className="about__stats" data-reveal-group>
            {STATS.map((s) => (
              <div className="stat" key={s.label} data-reveal-item>
                <span className="stat__value">
                  {s.value}<em>{s.suffix}</em>
                </span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="about__sign" data-reveal>
            <span className="about__sign-name">Mev</span>
            <span className="about__sign-role">Founder &amp; Creative Director</span>
          </div>
        </div>
      </div>
    </section>
  )
}
