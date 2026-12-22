import { useEffect } from 'react'
import { ArtworkGallery } from './components/ArtworkGallery'
import { CommissionSection } from './components/CommissionSection'
import { ContactSection } from './components/ContactSection'
import { MediaShowcase } from './components/MediaShowcase'
import { CursorFollower, Header, Hero } from './components/SiteChrome'

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!media.matches) return

    const cursor = document.querySelector<HTMLElement>('.cursor-follower')
    if (!cursor) return
    const move = (event: PointerEvent) => {
      cursor.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`)
      cursor.classList.add('cursor-visible')
    }
    const hover = (event: PointerEvent) => {
      cursor.classList.toggle('cursor-large', Boolean((event.target as HTMLElement).closest('a, button')))
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', hover)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', hover)
    }
  }, [])

  return (
    <>
      <CursorFollower />
      <Header />
      <main id="top">
        <Hero />
        <ArtworkGallery />
        <MediaShowcase />
        <CommissionSection />
        <ContactSection />
      </main>
    </>
  )
}

export default App
