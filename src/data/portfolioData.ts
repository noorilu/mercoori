export type ArtworkCategory =
  | 'Character art'
  | 'Thumbnails / MVs'
  | 'Sketches'

export type Artwork = {
  id: string
  title: string
  category: ArtworkCategory
  year: string
  tools: string[]
  note: string
  colors: [string, string, string]
  motif: 'portrait' | 'flower' | 'window' | 'bird' | 'study' | 'cover'
}

export type AudioTrack = {
  id: string
  title: string
  subtitle: string
  roles: string[]
  src: string
  fallbackSrc: string
}

export type VideoSample = {
  id: string
  title: string
  kind: 'YouTube' | 'Local preview'
  description: string
  source: string
}

export type Commission = {
  title: string
  from: string
  unit: string
  description: string
  turnaround: string
  includes: string[]
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const dialogue = [
  'hi, i’m noori — i make little worlds with color and sound.',
  'sometimes that means character art; sometimes it means a song that feels like a hug.',
  'this is my small corner for illustrations, vocals, mixes, and moving pictures.',
  'stay a little, look around, and tell me what you’d like to make together.',
]

export const artworks: Artwork[] = [
  {
    id: 'mosslight',
    title: 'Mosslight',
    category: 'Character art',
    year: '2025',
    tools: ['Clip Studio Paint', 'Procreate'],
    note: 'A quiet character study for a story about finding your way home.',
    colors: ['#C4D5AE', '#F3D985', '#55715A'],
    motif: 'portrait',
  },
  {
    id: 'garden-song',
    title: 'A garden song',
    category: 'Thumbnails / MVs',
    year: '2025',
    tools: ['Procreate', 'After Effects'],
    note: 'Cover artwork made to feel like the first warm afternoon of spring.',
    colors: ['#E6C7A4', '#EAF0CC', '#78936A'],
    motif: 'flower',
  },
  {
    id: 'little-window',
    title: 'A little window',
    category: 'Sketches',
    year: '2024',
    tools: ['Procreate'],
    note: 'A loose color sketch from a slow morning at home.',
    colors: ['#CCD6C0', '#F4E7C8', '#788B79'],
    motif: 'window',
  },
  {
    id: 'songbird',
    title: 'Songbird',
    category: 'Character art',
    year: '2024',
    tools: ['Clip Studio Paint'],
    note: 'A small portrait about making room for a new beginning.',
    colors: ['#E5C5B5', '#D6DFA5', '#64785A'],
    motif: 'bird',
  },
  {
    id: 'soft-study',
    title: 'Soft study no. 03',
    category: 'Sketches',
    year: '2024',
    tools: ['Procreate'],
    note: 'A page of shape and light studies; little things that caught my eye.',
    colors: ['#E9D7AC', '#BDD0B2', '#8A9B79'],
    motif: 'study',
  },
  {
    id: 'after-rain',
    title: 'After the rain',
    category: 'Thumbnails / MVs',
    year: '2023',
    tools: ['Procreate', 'After Effects'],
    note: 'A lyric video key visual for a song about taking the long way back.',
    colors: ['#B9D2C6', '#F1E8C9', '#57756D'],
    motif: 'cover',
  },
]

export const audioTracks: AudioTrack[] = [
  {
    id: 'vocal-demo',
    title: 'soft morning — vocal sample',
    subtitle: 'Built-in tone sample · swap in your recording',
    roles: ['Vocals', 'Harmony'],
    src: publicAsset('audio/soft-demo.wav'),
    fallbackSrc: publicAsset('audio/soft-demo.wav'),
  },
  {
    id: 'mix-demo',
    title: 'paper moons — mix sample',
    subtitle: 'Built-in tone sample · swap in your recording',
    roles: ['Mix', 'Arrangement'],
    src: publicAsset('audio/soft-demo.wav'),
    fallbackSrc: publicAsset('audio/soft-demo.wav'),
  },
]

export const videoSamples: VideoSample[] = [
  {
    id: 'mv-garden',
    title: 'A garden song',
    kind: 'YouTube',
    description: 'MV · illustration, edit, and little bits of animation',
    source: 'M7lc1UVf-VE',
  },
  {
    id: 'mv-after-rain',
    title: 'After the rain',
    kind: 'Local preview',
    description: 'Lyric video · placeholder for a local .mp4 preview',
    source: publicAsset('video/after-the-rain.mp4'),
  },
]

export const commissions: Commission[] = [
  {
    title: 'Illustration',
    from: '$80',
    unit: 'per piece',
    description: 'Expressive character art with a soft, storybook finish.',
    turnaround: '2–4 weeks',
    includes: ['One character, waist-up', 'Simple background', 'Two small revisions'],
  },
  {
    title: 'Vocal mix',
    from: '$60',
    unit: 'per song',
    description: 'Warm lead vocals, harmonies, or a gentle vocal mix.',
    turnaround: '1–3 weeks',
    includes: ['One lead vocal stem', 'Light tuning and timing', 'One revision pass'],
  },
  {
    title: 'MV / lyric video',
    from: '$180',
    unit: 'per video',
    description: 'A little moving world for your song or story.',
    turnaround: '3–6 weeks',
    includes: ['Up to 60 seconds', 'Simple motion and typography', '1080p delivery'],
  },
]

export const terms = [
  {
    title: 'How does the process work?',
    body: 'Send a short brief and any references. I’ll reply with a quote and schedule, then share a sketch or rough cut before finishing the piece.',
  },
  {
    title: 'Payment, changes & cancellation',
    body: 'A 50% deposit reserves your slot, with the balance due before final files. Each tier includes the revisions listed above; extra changes can be quoted separately.',
  },
  {
    title: 'Usage & credit',
    body: 'Personal and promotional use is included unless we agree otherwise. Please credit “noori / mercoori” when sharing. Commercial usage and rush requests are welcome to discuss.',
  },
]

export const socialLinks = [
  { label: 'YouTube', href: 'https://www.youtube.com/@noori', handle: '@noori' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/noori.bsky.social', handle: '@noori.bsky.social' },
  { label: 'X', href: 'https://x.com/noori', handle: '@noori' },
]

export const discordHandle = 'noori.makes'
export const contactEmail = 'hello@mercoori.com'
