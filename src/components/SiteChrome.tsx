import { useState } from 'react'
import { dialogue } from '../data/portfolioData'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Art', href: '#art' },
  { label: 'Audio & MVs', href: '#audio' },
  { label: 'Commissions', href: '#commissions' },
  { label: 'Contact', href: '#contact' },
]

function Avatar() {
  return (
    <svg viewBox="0 0 260 290" role="img" aria-label="Illustrated noori avatar placeholder">
      <rect width="260" height="290" rx="130" fill="#E2E9D4" />
      <circle cx="203" cy="55" r="31" fill="#D8D97A" />
      <path d="M37 289 Q45 201 131 194 Q218 201 225 289Z" fill="#6D875D" />
      <ellipse cx="131" cy="124" rx="64" ry="78" fill="#EECFB0" />
      <path d="M67 124 Q53 39 133 43 Q213 48 195 142 Q179 93 141 87 Q112 111 67 124Z" fill="#425544" />
      <path d="M97 137 Q112 148 124 137 M145 137 Q160 148 174 137" fill="none" stroke="#425544" strokeWidth="5" strokeLinecap="round" />
      <path d="M119 170 Q132 179 147 168" fill="none" stroke="#B77D6B" strokeWidth="5" strokeLinecap="round" />
      <path d="M42 240 Q80 218 109 249 M152 249 Q188 217 220 242" fill="none" stroke="#D8D97A" strokeWidth="8" strokeLinecap="round" opacity=".8" />
    </svg>
  )
}

export function CursorFollower() {
  return <span className="cursor-follower" aria-hidden="true" />
}

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="mercoori home">
        <span className="brand-mark" aria-hidden="true">m.</span>
        <span>mercoori</span>
      </a>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-note" href="#contact"><span className="status-dot" /> Open for projects</a>
    </header>
  )
}

export function Hero() {
  const [line, setLine] = useState(0)
  const nextLine = () => setLine((current) => (current + 1) % dialogue.length)

  return (
    <section className="hero section" id="about">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-sparkle">✳</span> illustrator · vocalist · daydreamer</p>
        <h1>A little universe<br />of things <em>made by noori.</em></h1>
        <p className="hero-lede">Soft colors, small stories, and sounds for the in-between moments.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#art">Wander through <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#commissions">Make something together <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta mono">
          <span>INDEPENDENT CREATOR</span>
          <span>BASED IN A QUIET CORNER OF THE INTERNET</span>
        </div>
      </div>
      <div className="intro-card">
        <div className="intro-art">
          <div className="avatar-frame"><Avatar /></div>
          <span className="avatar-note mono">your friendly neighborhood noori</span>
          <span className="floating-sparkle sparkle-one">✳</span>
          <span className="floating-sparkle sparkle-two">✦</span>
        </div>
        <div className="dialogue-box">
          <div className="dialogue-header">
            <span>noori <span className="dialogue-heart">♡</span></span>
            <span className="mono">HELLO THERE</span>
          </div>
          <p key={line} className="dialogue-line">{dialogue[line]}</p>
          <div className="dialogue-footer">
            <span className="dialogue-dots" aria-label={`Line ${line + 1} of ${dialogue.length}`}>
              {dialogue.map((_, index) => <i className={index === line ? 'active' : ''} key={index} />)}
            </span>
            <button onClick={nextLine} aria-label="Next introduction line">Next <span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div className="open-badge"><span className="status-dot" /><span>Commissions open<br />Collabs welcome</span></div>
      </div>
      <a className="scroll-cue mono" href="#art"><span>SCROLL A LITTLE</span><span aria-hidden="true">↓</span></a>
    </section>
  )
}
