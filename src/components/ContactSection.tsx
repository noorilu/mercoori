import { useState } from 'react'
import { contactEmail, discordHandle, socialLinks } from '../data/portfolioData'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(discordHandle)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <section className="contact-section reveal" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">04 / your turn</p>
          <h2>Something on<br />your <em>mind?</em></h2>
          <p>Big idea, tiny question, or just a hello — my inbox is open.</p>
          <a className="button button-light" href={`mailto:${contactEmail}`}>Write me a note <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-links">
          <div className="contact-link-list">
            {socialLinks.map((link) => (
              <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                <span>{link.label}</span><span className="mono">{link.handle}</span><span aria-hidden="true">↗</span>
              </a>
            ))}
            <button className="discord-copy" onClick={copyDiscord}>
              <span>Discord</span><span className="mono">{copied ? 'Copied!' : discordHandle}</span><span aria-hidden="true">{copied ? '✓' : '⧉'}</span>
            </button>
          </div>
          <a className="contact-email mono" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
        <span className="contact-orbit orbit-a" aria-hidden="true" />
        <span className="contact-orbit orbit-b" aria-hidden="true" />
      </section>
      <footer className="site-footer">
        <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">m.</span><span>mercoori</span></a>
        <span className="footer-note">Made slowly, with care <span aria-hidden="true">♡</span></span>
        <span className="mono">© {new Date().getFullYear()} NOORI</span>
      </footer>
    </>
  )
}
