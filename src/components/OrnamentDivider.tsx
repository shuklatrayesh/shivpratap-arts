export default function OrnamentDivider({ dark = false }: { dark?: boolean }) {
  const c = dark ? "rgba(240,200,50,0.38)" : "rgba(165,108,10,0.32)"
  return (
    <div className="ornament-divider">
      <div className="ornament-divider__line" style={{ background: `linear-gradient(to right,transparent,${c})` }} />
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill={dark ? "rgba(240,200,50,0.48)" : "rgba(165,108,10,0.38)"} /></svg>
      <div className="ornament-divider__line ornament-divider__line--right" style={{ background: `linear-gradient(to left,transparent,${c})` }} />
    </div>
  )
}
