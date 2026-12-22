import { useEffect, useState } from 'react'
import { artworks, type Artwork, type ArtworkCategory } from '../data/portfolioData'

const filters: Array<'All' | ArtworkCategory> = [
  'All',
  'Character art',
  'Thumbnails / MVs',
  'Sketches',
]

function ArtworkVisual({ artwork, large = false }: { artwork: Artwork; large?: boolean }) {
  const [base, glow, ink] = artwork.colors

  return (
    <svg
      className={`artwork-visual${large ? ' artwork-visual-large' : ''}`}
      viewBox="0 0 640 460"
      role="img"
      aria-label={`Illustrated placeholder artwork: ${artwork.title}`}
    >
      <rect width="640" height="460" fill={base} />
      <circle cx="500" cy="90" r="118" fill={glow} opacity=".82" />
      <path d="M0 338 Q150 258 280 342 T640 316 V460 H0Z" fill={ink} opacity=".18" />
      {artwork.motif === 'portrait' && (
        <>
          <path d="M186 460 Q200 328 320 316 Q444 328 458 460Z" fill={ink} />
          <ellipse cx="320" cy="221" rx="98" ry="122" fill="#F2D8B9" />
          <path d="M220 206 Q204 72 324 93 Q439 96 418 246 Q392 178 347 166 Q289 203 220 206Z" fill={ink} />
          <path d="M258 230 Q285 246 300 230 M340 230 Q365 246 382 230" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
          <path d="M292 284 Q320 300 349 282" fill="none" stroke="#BC8071" strokeWidth="7" strokeLinecap="round" />
        </>
      )}
      {artwork.motif === 'flower' && (
        <>
          <path d="M318 460 Q340 316 325 224" fill="none" stroke={ink} strokeWidth="16" strokeLinecap="round" />
          <path d="M326 348 Q226 302 203 328 Q239 380 326 371 M330 310 Q419 260 454 288 Q428 333 330 337" fill={ink} opacity=".8" />
          <g transform="translate(326 174)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse key={angle} cx="0" cy="-58" rx="35" ry="63" fill={glow} transform={`rotate(${angle})`} />
            ))}
            <circle r="39" fill="#D99069" />
          </g>
        </>
      )}
      {artwork.motif === 'window' && (
        <>
          <rect x="134" y="65" width="370" height="305" rx="184" fill="#F7F1DC" />
          <rect x="158" y="89" width="322" height="281" rx="160" fill={glow} />
          <path d="M318 92 V368 M160 230 H479" stroke="#F7F1DC" strokeWidth="12" />
          <path d="M210 310 Q245 250 286 308 T364 296 T438 306" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" />
          <circle cx="393" cy="164" r="31" fill="#F7F1DC" />
        </>
      )}
      {artwork.motif === 'bird' && (
        <>
          <path d="M160 430 Q250 380 310 230 Q392 137 474 203 Q528 251 464 304 Q410 348 353 285 Q328 362 250 460Z" fill={ink} />
          <circle cx="420" cy="225" r="8" fill="#F7F1DC" />
          <path d="M470 237 L530 253 L477 267Z" fill="#D99069" />
          <path d="M335 264 Q251 193 218 250 Q250 312 346 302" fill={glow} />
          <path d="M184 430 Q355 409 487 438" fill="none" stroke="#F7F1DC" strokeWidth="8" opacity=".8" />
        </>
      )}
      {artwork.motif === 'study' && (
        <>
          <path d="M148 375 Q155 204 263 134 Q370 105 409 212 Q444 322 348 376Z" fill={glow} />
          <path d="M307 373 Q295 270 349 173 Q405 222 422 372Z" fill={ink} opacity=".76" />
          <circle cx="227" cy="190" r="43" fill="#F7F1DC" opacity=".88" />
          <path d="M116 411 Q260 363 514 405" fill="none" stroke={ink} strokeWidth="7" opacity=".42" />
          <path d="M178 108 Q208 79 242 104 M423 94 Q454 67 482 95" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity=".5" />
        </>
      )}
      {artwork.motif === 'cover' && (
        <>
          <path d="M131 337 Q260 240 373 309 T561 293 V460 H131Z" fill={ink} opacity=".7" />
          <circle cx="328" cy="201" r="78" fill={glow} />
          <path d="M236 338 Q285 271 334 333 T432 331" fill="none" stroke="#F7F1DC" strokeWidth="11" strokeLinecap="round" />
          <path d="M184 168 Q220 127 252 166 M408 119 Q440 82 474 118" fill="none" stroke="#F7F1DC" strokeWidth="8" strokeLinecap="round" opacity=".8" />
        </>
      )}
      <path d="M0 430 Q104 399 188 433 T354 431 T520 430 T640 427 V460 H0Z" fill={ink} opacity=".14" />
    </svg>
  )
}

function ArtworkDetails({ artwork, onClose }: { artwork: Artwork; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('dialog-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('dialog-open')
    }
  }, [onClose])

  return (
    <div className="lightbox-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
        <button className="icon-button lightbox-close" onClick={onClose} aria-label="Close artwork details">
          ×
        </button>
        <ArtworkVisual artwork={artwork} large />
        <div className="lightbox-copy">
          <p className="eyebrow">{artwork.category} · {artwork.year}</p>
          <h3 id="lightbox-title">{artwork.title}</h3>
          <p>{artwork.note}</p>
          <p className="mono">Tools · {artwork.tools.join(' / ')}</p>
        </div>
      </div>
    </div>
  )
}

export function ArtworkGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [selected, setSelected] = useState<Artwork | null>(null)
  const visibleArtworks = filter === 'All'
    ? artworks
    : artworks.filter((artwork) => artwork.category === filter)

  return (
    <section className="section art-section" id="art">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / made by hand</p>
          <h2>Art & illustration</h2>
        </div>
        <p>A few little worlds, gathered here.</p>
      </div>
      <div className="filter-row" role="group" aria-label="Filter artwork">
        {filters.map((option) => (
          <button
            className={`filter-chip${filter === option ? ' is-active' : ''}`}
            key={option}
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="art-grid">
        {visibleArtworks.map((artwork) => (
          <button
            className="art-card"
            key={artwork.id}
            onClick={() => setSelected(artwork)}
            aria-label={`View ${artwork.title}, ${artwork.category}`}
          >
            <ArtworkVisual artwork={artwork} />
            <span className="art-caption">
              <span><strong>{artwork.title}</strong><small>{artwork.category}</small></span>
              <span className="art-arrow" aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      {selected && <ArtworkDetails artwork={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
