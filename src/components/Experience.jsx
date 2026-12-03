import { PROCESS, TEAM } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="shell">
        <div className="experience__head">
          <p className="eyebrow" data-reveal><span className="dot" /> The Experience</p>
          <h2 className="display" data-reveal>
            Four unhurried <em>steps.</em>
          </h2>
          <p className="experience__lead" data-reveal>
            The same care whether you are here for a trim or a wedding. This is how an appointment
            at glowbymev unfolds.
          </p>
        </div>

        <div className="experience__steps" data-reveal-group>
          {PROCESS.map((p) => (
            <article className="step" key={p.step} data-reveal-item>
              <span className="step__num">{p.step}</span>
              <h3 className="step__title">{p.title}</h3>
              <p className="step__copy">{p.copy}</p>
            </article>
          ))}
        </div>

        <div className="team">
          <div className="team__head">
            <p className="eyebrow" data-reveal><span className="dot" /> The Hands</p>
            <h3 className="display team__title" data-reveal>
              Behind the <em>chair.</em>
            </h3>
          </div>
          <div className="team__grid" data-reveal-group>
            {TEAM.map((t) => (
              <div className="member" key={t.name} data-reveal-item>
                <span className="member__mono">{t.name.charAt(0)}</span>
                <div>
                  <span className="member__name">{t.name}</span>
                  <span className="member__role">{t.role}</span>
                  <span className="member__note">{t.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
