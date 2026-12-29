import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import BlogCard from '../components/BlogCard'
import VideoPlayer from '../components/VideoPlayer'
import { BLOG_POSTS } from '../data/blogs'
import type { BlogPost } from '../types/types'

export default function Blogs() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [activeVideoPost, setActiveVideoPost] = useState<BlogPost | null>(null)

  const featured = BLOG_POSTS[0]
  const rest = BLOG_POSTS.slice(1)

  return (
    <div style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <PageHeader eyebrow="STORIES & INSIGHTS" title="Our Blogs" subtitle="Heritage, craft, and culture — stories worth reading." />
      <div className="blogs-page__inner">
        {/* Featured post */}
        <div
          className="blog-featured"
          style={{
            boxShadow: "0 8px 32px rgba(110,70,8,0.12)",
            border: "1px solid rgba(192,144,32,0.14)",
            cursor: featured?.video_url ? "pointer" : "default",
          }}
          onClick={() => { if (featured?.video_url) setActiveVideoPost(featured) }}
        >
          <div className="blog-featured__image-wrap" style={{ height: 360, position: 'relative' }}>
            <img src={featured.img} alt={featured.title} className="blog-featured__image" />
            <div className="blog-featured__overlay" style={{ background: "linear-gradient(to top,rgba(20,10,2,0.88) 0%,rgba(20,10,2,0.3) 55%,transparent 100%)" }} />

            {featured.video_url && (
              <div style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'rgba(20, 10, 2, 0.75)',
                border: '1px solid rgba(192, 144, 32, 0.4)',
                borderRadius: '20px',
                padding: '5px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#F0D040',
                fontSize: '12px',
                fontWeight: 600,
                fontFamily: 'Lato, sans-serif',
                zIndex: 2,
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Watch {featured.type === 'portrait' ? 'Reel' : 'Video'}
              </div>
            )}

            <div className="blog-featured__content">
              <div className="blog-featured__meta">
                <span className="blog-featured__category" style={{ background: "rgba(192,144,32,0.25)", color: "#E8C040", fontFamily: "Lato,sans-serif", border: "1px solid rgba(192,144,32,0.3)" }}>{featured.category}</span>
                <span className="blog-featured__date" style={{ color: "rgba(220,185,100,0.6)", fontFamily: "Lato,sans-serif" }}>{featured.date} · {featured.readTime} read</span>
              </div>
              <h3 className="blog-featured__title" style={{ fontFamily: "Lora,serif", color: "#FDF8EE" }}>{featured.title}</h3>
              <p className="blog-featured__excerpt" style={{ fontFamily: "Lato,sans-serif", color: "rgba(235,205,150,0.72)", lineHeight: 1.7 }}>{featured.excerpt}</p>
            </div>
          </div>
        </div>

        {/* Other posts */}
        <div className="blogs-page__grid">
          {rest.map((post, i) => (
            <BlogCard
              key={post.title}
              post={post}
              index={i}
              onWatch={p => { if (p.video_url) setActiveVideoPost(p) }}
            />
          ))}
        </div>
      </div>

      {/* Video Modal Overlay for YouTube / Cloudinary Playback */}
      {activeVideoPost && activeVideoPost.video_url && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 7, 1, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setActiveVideoPost(null)}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: activeVideoPost.type === 'portrait' ? '400px' : '800px',
              background: '#1A0D02',
              border: '1px solid rgba(192, 144, 32, 0.3)',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ minWidth: 0, paddingRight: '12px' }}>
                <span style={{ fontSize: '11px', color: '#E8C040', fontFamily: 'Lato, sans-serif', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {activeVideoPost.video_source === 'cloudinary' ? 'Cloudinary Video' : 'YouTube Video'} · {activeVideoPost.type === 'portrait' ? 'Portrait Reel' : 'Landscape'}
                </span>
                <h3 style={{ margin: '2px 0 0', fontFamily: 'Lora, serif', color: '#FDF8EE', fontSize: '18px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {activeVideoPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoPost(null)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(192,144,32,0.3)',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F0D040',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
                title="Close"
              >
                ✕
              </button>
            </div>

            <VideoPlayer
              video_url={activeVideoPost.video_url}
              video_source={activeVideoPost.video_source || 'youtube'}
              type={activeVideoPost.type || 'landscape'}
              title={activeVideoPost.title}
              poster={activeVideoPost.img}
              autoPlay
            />

            {(activeVideoPost.description || activeVideoPost.excerpt) && (
              <p style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(235, 205, 150, 0.8)', fontSize: '13px', lineHeight: 1.6, margin: '14px 0 0' }}>
                {activeVideoPost.description || activeVideoPost.excerpt}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Newsletter */}
      <section className="newsletter" style={{ background: "linear-gradient(138deg,#261303 0%,#5A3A0C 35%,#3D2308 65%,#180D02 100%)" }}>
        <div className="newsletter__glow" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(192,144,32,0.09) 0%,transparent 75%)" }} />
        <div className="newsletter__content">
          <p className="newsletter__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#C09020" }}>STAY INFORMED</p>
          <h3 className="newsletter__title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#FDF8EE" }}>
            Heritage in Your Inbox
          </h3>
          <p className="newsletter__desc" style={{ fontFamily: "Lato,sans-serif", color: "rgba(230,198,130,0.65)", lineHeight: 1.8 }}>
            Subscribe to receive new blog posts, product launches, and behind-the-scenes artisan stories every fortnight.
          </p>
          {subscribed
            ? <div className="newsletter__success" style={{ background: "rgba(192,144,32,0.15)", color: "#E8C040", border: "1px solid rgba(192,144,32,0.3)", fontFamily: "Lato,sans-serif" }}>
                ✓ You're subscribed — thank you!
              </div>
            : <div className="newsletter__form">
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                  placeholder="Your email address"
                  className="newsletter__input"
                  style={{ background: "rgba(255,248,225,0.08)", border: "1px solid rgba(200,155,30,0.3)", color: "rgba(220,185,100,0.9)", fontFamily: "Lato,sans-serif" }}
                />
                <button
                  onClick={() => email && setSubscribed(true)}
                  className="newsletter__btn"
                  style={{ fontFamily: "Lato,sans-serif", background: "linear-gradient(135deg,#CA8B18,#9E6A0C)", boxShadow: "0 3px 14px rgba(158,100,10,0.35)" }}
                >
                  SUBSCRIBE
                </button>
              </div>
          }
        </div>
      </section>
    </div>
  )
}

