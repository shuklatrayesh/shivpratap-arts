import { useState, useMemo } from 'react'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, CATS, SORT_OPTS } from '../data/products'

export default function Products() {
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("All")
  const [sort, setSort] = useState("Default")

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p =>
      (cat === "All" || p.categories?.includes(cat) || p.category === cat) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === "Price: Low → High") list = [...list].sort((a,b) => a.price - b.price)
    else if (sort === "Price: High → Low") list = [...list].sort((a,b) => b.price - a.price)
    else if (sort === "Name: A–Z") list = [...list].sort((a,b) => a.name.localeCompare(b.name))
    return list
  }, [search, cat, sort])

  return (
    <div className="products-page" style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <PageHeader eyebrow="OUR COLLECTION" title="All Products" subtitle="Explore our collection of traditional handcrafted Indian art." />

      <div className="products-page__inner">
        {/* Category pills */}
        <div className="products-page__cats">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="products-page__cat-btn"
              style={{
                fontFamily: "Lato,sans-serif",
                background: cat === c ? "linear-gradient(135deg,#CA8B18,#9E6A0C)" : "#FFFCF4",
                color: cat === c ? "white" : "#7A5C20",
                border: cat === c ? "none" : "1px solid rgba(192,144,32,0.25)",
                boxShadow: cat === c ? "0 3px 12px rgba(158,100,10,0.32)" : "none",
                transform: cat === c ? "scale(1.04)" : "scale(1)",
              }}
            >{c}</button>
          ))}
        </div>

        {/* Search + Sort row */}
        <div className="products-page__filters">
          <div className="products-page__search" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.22)", boxShadow: "0 2px 14px rgba(110,70,8,0.06)" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9A7018" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="products-page__search-input"
              style={{ fontFamily: "Lato,sans-serif", color: "#3D2808" }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ color: "#9A7018" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="products-page__sort"
            style={{ fontFamily: "Lato,sans-serif", color: "#3D2808", background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.22)", boxShadow: "0 2px 14px rgba(110,70,8,0.06)", minWidth: 175 }}
          >
            {SORT_OPTS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>

        <p className="products-page__count" style={{ fontFamily: "Lato,sans-serif", color: "#9A7018" }}>
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
        </p>

        {filtered.length > 0
          ? <div className="products-page__grid">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div>
          : <div className="products-page__empty"><p style={{ fontFamily: "Lora,serif", fontSize: "18px", color: "#7A5C20" }}>No products match your search.</p></div>
        }
      </div>
    </div>
  )
}
