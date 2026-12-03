const WORDS = ['Bridal Styling', 'Editorial Makeup', 'Colour & Balayage', 'Skin Rituals', 'Lash Artistry', 'Occasion Hair']

export default function Marquee() {
  const row = (
    <div className="marquee__row">
      {WORDS.map((w) => (
        <span key={w} className="marquee__item">
          {w}
          <i className="marquee__star">✳</i>
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
        {row}
      </div>
    </div>
  )
}
