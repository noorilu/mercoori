import { useState } from 'react'
import { audioTracks, videoSamples, type VideoSample } from '../data/portfolioData'
import { AudioPlayer } from './AudioPlayer'

function VideoCard({ sample }: { sample: VideoSample }) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <article className="video-card">
      <div className="video-frame">
        {sample.kind === 'YouTube' ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${sample.source}`}
            title={`${sample.title} video`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : unavailable ? (
          <div className="video-placeholder" role="status">
            <span className="video-placeholder-art" aria-hidden="true">✦</span>
            <span>Drop a local .mp4 into <code>public/video</code></span>
          </div>
        ) : (
          <video
            src={sample.source}
            controls
            preload="metadata"
            onError={() => setUnavailable(true)}
            aria-label={`${sample.title} local video preview`}
          />
        )}
      </div>
      <div className="video-caption">
        <div><h3>{sample.title}</h3><p>{sample.description}</p></div>
        <span className="video-kind mono">{sample.kind === 'YouTube' ? 'YT' : 'MP4'}</span>
      </div>
    </article>
  )
}

export function MediaShowcase() {
  return (
    <section className="section media-section reveal" id="audio">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / things you can hear & see</p>
          <h2>Audio & moving pictures</h2>
        </div>
        <p>Little snippets from the studio.</p>
      </div>
      <div className="media-subheading">
        <h3>Listen in</h3>
        <span className="mono">VOCALS · MIXES · ARRANGEMENTS</span>
      </div>
      <div className="audio-grid">
        {audioTracks.map((track) => <AudioPlayer key={track.id} track={track} />)}
      </div>
      <div className="video-heading">
        <h3>Watch a little</h3>
        <p className="mono">MUSIC VIDEOS · LYRIC VIDEOS · ANIMATION</p>
      </div>
      <div className="video-grid">
        {videoSamples.map((sample) => <VideoCard key={sample.id} sample={sample} />)}
      </div>
    </section>
  )
}
