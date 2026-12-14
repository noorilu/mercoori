import { useRef, useState } from 'react'
import type { AudioTrack } from '../data/portfolioData'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

export function AudioPlayer({ track }: { track: AudioTrack }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [source, setSource] = useState(track.src)
  const [usingFallback, setUsingFallback] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [unavailable, setUnavailable] = useState(false)

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio || unavailable) return
    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setUnavailable(true)
        setIsPlaying(false)
      }
    } else {
      audio.pause()
    }
  }

  const handleError = () => {
    if (!usingFallback && source !== track.fallbackSrc) {
      setUsingFallback(true)
      setSource(track.fallbackSrc)
      setCurrentTime(0)
      setDuration(0)
      return
    }
    setUnavailable(true)
    setIsPlaying(false)
  }

  return (
    <article className="audio-card">
      <audio
        ref={audioRef}
        src={source}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={handleError}
      />
      <div className="audio-card-top">
        <span className="audio-mark" aria-hidden="true">♫</span>
        <div className="audio-title">
          <h3>{track.title}</h3>
          <p>{usingFallback ? 'Tiny placeholder tone · swap in your sample' : track.subtitle}</p>
        </div>
        <button
          className="play-button"
          onClick={togglePlayback}
          disabled={unavailable}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title}`}
        >
          {unavailable ? '!' : isPlaying ? 'Ⅱ' : '▶'}
        </button>
      </div>
      <div className="audio-progress">
        <span className="mono">{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(currentTime, duration || 0)}
          onChange={(event) => {
            const time = Number(event.currentTarget.value)
            if (audioRef.current) audioRef.current.currentTime = time
            setCurrentTime(time)
          }}
          aria-label={`Seek ${track.title}`}
          disabled={!duration || unavailable}
          style={{ '--progress': `${duration ? (currentTime / duration) * 100 : 0}%` } as React.CSSProperties}
        />
        <span className="mono">{formatTime(duration)}</span>
      </div>
      {unavailable && <p className="audio-error" role="status">Audio sample unavailable. Try again after adding an audio file.</p>}
      <div className="tag-row">
        {track.roles.map((role) => <span className="tag" key={role}>{role}</span>)}
      </div>
    </article>
  )
}
