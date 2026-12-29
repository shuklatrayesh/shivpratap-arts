import type { CSSProperties } from 'react'

export interface VideoPlayerProps {
  video_url: string
  video_source?: 'youtube' | 'cloudinary'
  type?: 'landscape' | 'portrait'
  title?: string
  poster?: string
  autoPlay?: boolean
  className?: string
  style?: CSSProperties
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

export default function VideoPlayer({
  video_url,
  video_source = 'youtube',
  type = 'landscape',
  title = 'Video player',
  poster,
  autoPlay = false,
  className = '',
  style = {},
}: VideoPlayerProps) {
  // Determine if it's YouTube or direct/Cloudinary
  const isYouTube = video_source === 'youtube' || video_url.includes('youtube.com') || video_url.includes('youtu.be')
  const isPortrait = type === 'portrait'
  const aspectRatio = isPortrait ? '9 / 16' : '16 / 9'

  const containerStyle: CSSProperties = {
    position: 'relative',
    width: '100%',
    aspectRatio,
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: '#110802',
    ...style,
  }

  if (isYouTube) {
    const ytId = extractYouTubeId(video_url)
    const embedUrl = ytId
      ? `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1${autoPlay ? '&autoplay=1' : ''}`
      : video_url

    return (
      <div className={`video-player-container ${className}`} style={containerStyle}>
        <iframe
          src={embedUrl}
          title={title}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    )
  }

  // Cloudinary / HTML5 direct video player
  return (
    <div className={`video-player-container ${className}`} style={containerStyle}>
      <video
        src={video_url}
        poster={poster}
        controls
        playsInline
        autoPlay={autoPlay}
        style={{
          width: '100%',
          height: '100%',
          objectFit: isPortrait ? 'cover' : 'contain',
          backgroundColor: '#000',
        }}
      >
        Your browser does not support HTML video.
      </video>
    </div>
  )
}
