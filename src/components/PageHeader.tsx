import OrnamentDivider from './OrnamentDivider'

export default function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="page-header" style={{ background: "linear-gradient(180deg,#FDF3DC 0%,transparent 100%)" }}>
      <p className="page-header__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>{eyebrow}</p>
      <h1 className="page-header__title" style={{ fontFamily: "Cinzel,serif", fontWeight: 700, color: "#5C3A08" }}>{title}</h1>
      {subtitle && <p className="page-header__subtitle" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", fontWeight: 300 }}>{subtitle}</p>}
      <OrnamentDivider />
    </div>
  )
}
