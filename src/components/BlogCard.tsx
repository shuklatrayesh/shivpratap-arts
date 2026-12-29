import { useState } from 'react'
import type { BlogPost } from '../types/types'

interface BlogCardProps {
  post: BlogPost
  index: number
  onWatch?: (post: BlogPost) => void
}

export default function BlogCard({ post, onWatch }: BlogCardProps) {
  const [hov, setHov] = useState(false)
  const hasVideo = Boolean(post.video_url)

  return (
    <div
      className="blog-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => onWatch?.(post)}
      style={{
        background: "#FFFCF4",
        border: `1px solid ${hov ? "rgba(192,144,32,0.32)" : "rgba(200,160,40,0.12)"}`,
        boxShadow: hov ? "0 16px 44px rgba(110,70,8,0.15)" : "0 4px 20px rgba(110,70,8,0.07)",
        transform: hov ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
        cursor: hasVideo ? "pointer" : "default",
      }}
    >
      <div className="blog-card__image-wrap" style={{ position: 'relative' }}>
        <img
          src={post.img || "https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=900&h=500&fit=crop&auto=format"}
          alt={post.title}
          className="blog-card__image"
          style={{ transform: hov ? "scale(1.07)" : "scale(1)", transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)" }}
        />
        {hasVideo && (
          <div style={{
            position: 'absolute',
            top: 10,
            right: 10,
            background: 'rgba(20, 10, 2, 0.75)',
            border: '1px solid rgba(192, 144, 32, 0.4)',
            borderRadius: '20px',
            padding: '3px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#F0D040',
            fontSize: '11px',
            fontWeight: 600,
            fontFamily: 'Lato, sans-serif',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            {post.type === 'portrait' ? 'Reel' : 'Video'}
          </div>
        )}
      </div>
      <div className="blog-card__body">
        <span className="blog-card__category" style={{ background: "#F5E9B8", color: "#8B6010", fontFamily: "Lato,sans-serif" }}>{post.category || "HERITAGE"}</span>
        <h4 className="blog-card__title" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{post.title}</h4>
        <p className="blog-card__excerpt" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", lineHeight: 1.7 }}>{post.excerpt || post.description}</p>
        <div className="blog-card__meta">
          <span className="blog-card__date" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>{post.date || post.created_at || "Recent"}</span>
          <span className="blog-card__read-time" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>{post.readTime || (post.type === 'portrait' ? '1 min reel' : '3 min watch')}</span>
        </div>
      </div>
    </div>
  )
}

