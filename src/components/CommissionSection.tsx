import { commissions, terms } from '../data/portfolioData'

export function CommissionSection() {
  return (
    <section className="section commission-section reveal" id="commissions">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 / let’s make a little something</p>
          <h2>Commissions & collabs</h2>
        </div>
        <p>Have an idea? I’d love to hear the shape of it.</p>
      </div>
      <div className="commission-grid">
        {commissions.map((commission, index) => (
          <article className={`commission-card${index === 1 ? ' featured' : ''}`} key={commission.title}>
            <div className="commission-top">
              <span className="commission-number mono">0{index + 1}</span>
              <span className="commission-sparkle" aria-hidden="true">{['✿', '♫', '✳'][index]}</span>
            </div>
            <h3>{commission.title}</h3>
            <p className="commission-description">{commission.description}</p>
            <p className="price">{commission.from}<span> {commission.unit}</span></p>
            <div className="turnaround"><span className="mono">TURNAROUND</span><span>{commission.turnaround}</span></div>
            <ul>
              {commission.includes.map((item) => <li key={item}><span aria-hidden="true">＋</span>{item}</li>)}
            </ul>
            <a className="commission-link" href="#contact">Ask about this <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <div className="commission-note">
        <span className="note-flower" aria-hidden="true">✿</span>
        <div><strong>Not sure what fits?</strong><p>Tell me what you’re imagining and we can make a custom plan together.</p></div>
        <a href="#contact" aria-label="Get in touch about a custom commission">Say hello <span aria-hidden="true">↗</span></a>
      </div>
      <div className="terms-wrap">
        <div className="terms-heading">
          <div><p className="eyebrow">A few gentle notes</p><h3>Before we begin</h3></div>
          <p className="mono">TERMS OF SERVICE</p>
        </div>
        <div className="terms-list">
          {terms.map((term) => (
            <details key={term.title}>
              <summary>{term.title}<span aria-hidden="true">＋</span></summary>
              <p>{term.body}</p>
            </details>
          ))}
        </div>
        <p className="what-i-need"><span className="mono">WHAT I NEED FROM YOU</span> a short brief · references or moodboard · your deadline · where you’ll share it</p>
      </div>
    </section>
  )
}
