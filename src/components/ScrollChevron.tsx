export default function ScrollChevron() {
  return (
    <div className="scroll-chevron" style={{ animation: "bounceCaret 2.6s ease-in-out infinite" }}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgba(232,192,64,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  )
}
