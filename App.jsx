import { useState, useMemo } from "react";

const houses = [
  { id: 1, title: "Modern Loft Apartment", location: "Lagos Island, Lagos", city: "lagos", price: 180000, beds: 2, baths: 2, sqft: 950, type: "Apartment", photo: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80", landlord: "Chidi Okonkwo", phone: "+2348012345678", available: true, tags: ["Parking", "WiFi", "Security"], lat: 6.4541, lng: 3.3947 },
  { id: 2, title: "Spacious Family Duplex", location: "Gwarinpa, Abuja", city: "abuja", price: 350000, beds: 4, baths: 3, sqft: 2100, type: "Duplex", photo: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80", landlord: "Amina Bello", phone: "+2348023456789", available: true, tags: ["Garden", "Garage", "Generator"], lat: 9.1083, lng: 7.4588 },
  { id: 3, title: "Cozy Studio in VI", location: "Victoria Island, Lagos", city: "lagos", price: 120000, beds: 1, baths: 1, sqft: 480, type: "Studio", photo: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&q=80", landlord: "Seun Adeyemi", phone: "+2348034567890", available: true, tags: ["AC", "WiFi", "Security"], lat: 6.4281, lng: 3.4219 },
  { id: 4, title: "Executive Terrace House", location: "Lekki Phase 1, Lagos", city: "lagos", price: 500000, beds: 3, baths: 4, sqft: 1800, type: "Terrace", photo: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80", landlord: "Funke Ojo", phone: "+2348045678901", available: false, tags: ["Pool", "Gym", "24/7 Security"], lat: 6.4474, lng: 3.4553 },
  { id: 5, title: "Budget Self-Contain", location: "Surulere, Lagos", city: "lagos", price: 55000, beds: 1, baths: 1, sqft: 320, type: "Self-Contain", photo: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80", landlord: "Tunde Balogun", phone: "+2348056789012", available: true, tags: ["Water", "Security"], lat: 6.4969, lng: 3.3542 },
  { id: 6, title: "Luxury 3-Bed Flat", location: "Maitama, Abuja", city: "abuja", price: 420000, beds: 3, baths: 3, sqft: 1600, type: "Apartment", photo: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80", landlord: "Ibrahim Musa", phone: "+2348067890123", available: true, tags: ["Parking", "Generator", "CCTV"], lat: 9.0820, lng: 7.4891 },
  { id: 7, title: "Beachfront Bungalow", location: "Eleko Beach, Lagos", city: "lagos", price: 280000, beds: 3, baths: 2, sqft: 1200, type: "Bungalow", photo: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80", landlord: "Yemi Adebayo", phone: "+2348078901234", available: true, tags: ["Beach Access", "Garden", "Security"], lat: 6.3952, lng: 3.5903 },
  { id: 8, title: "Mini Flat in GRA", location: "GRA Phase 2, Port Harcourt", city: "port harcourt", price: 95000, beds: 1, baths: 1, sqft: 550, type: "Mini Flat", photo: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80", landlord: "Emeka Nwosu", phone: "+2348089012345", available: true, tags: ["AC", "Security", "Water"], lat: 4.8156, lng: 7.0498 },
  { id: 9, title: "4-Bedroom Mansion", location: "Old GRA, Port Harcourt", city: "port harcourt", price: 650000, beds: 4, baths: 5, sqft: 3200, type: "Mansion", photo: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80", landlord: "Chief Peterside", phone: "+2348090123456", available: true, tags: ["Pool", "BQ", "CCTV", "Generator"], lat: 4.8242, lng: 7.0392 },
  { id: 10, title: "Serviced 2-Bed Flat", location: "Wuse 2, Abuja", city: "abuja", price: 230000, beds: 2, baths: 2, sqft: 1000, type: "Apartment", photo: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80", landlord: "Fatima Aliyu", phone: "+2348001234567", available: true, tags: ["Serviced", "WiFi", "Parking"], lat: 9.0631, lng: 7.4836 },
  { id: 11, title: "Penthouse Suite", location: "Ikoyi, Lagos", city: "lagos", price: 900000, beds: 4, baths: 4, sqft: 2800, type: "Penthouse", photo: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=600&q=80", landlord: "Mrs. Coker", phone: "+2348011223344", available: true, tags: ["Rooftop", "Concierge", "Pool", "Gym"], lat: 6.4462, lng: 3.4363 },
  { id: 12, title: "Student Hostel Room", location: "Akoka, Lagos", city: "lagos", price: 30000, beds: 1, baths: 1, sqft: 180, type: "Room", photo: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80", landlord: "Mr. Adeyinka", phone: "+2348055443322", available: true, tags: ["WiFi", "Water", "Security"], lat: 6.5158, lng: 3.3956 },
];

const formatPrice = (p) => `₦${p.toLocaleString()}/yr`;

const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#ef4444" : "none"} stroke={filled ? "#ef4444" : "currentColor"} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const PinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const MapPinDot = ({ color = "#1a1a1a", size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" fill={color} />
    <circle cx="16" cy="16" r="6" fill="white" />
  </svg>
);

function MapView({ houses, favorites, onSelect, onToggleFav }) {
  const [tooltip, setTooltip] = useState(null);
  const lats = houses.map(h => h.lat);
  const lngs = houses.map(h => h.lng);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const padLat = (maxLat - minLat) * 0.15 || 0.5;
  const padLng = (maxLng - minLng) * 0.15 || 0.5;

  const toXY = (lat, lng, W, H) => ({
    x: ((lng - (minLng - padLng)) / ((maxLng + padLng) - (minLng - padLng))) * W,
    y: H - ((lat - (minLat - padLat)) / ((maxLat + padLat) - (minLat - padLat))) * H,
  });

  const W = 700, H = 440;

  return (
    <div style={{ position: "relative", background: "#e8f4e8", borderRadius: 20, overflow: "hidden", border: "1px solid #d0e8d0", margin: "0 0 24px" }}>
      {/* Map background grid */}
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c8dfc8" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="#e8f4e8" />
        <rect width={W} height={H} fill="url(#grid)" />
        {houses.map(h => {
          const { x, y } = toXY(h.lat, h.lng, W, H);
          const isFav = favorites.includes(h.id);
          return (
            <g key={h.id}
              style={{ cursor: "pointer" }}
              onClick={() => onSelect(h)}
              onMouseEnter={() => setTooltip(h.id)}
              onMouseLeave={() => setTooltip(null)}
            >
              <circle cx={x} cy={y} r="22" fill={isFav ? "#fef2f2" : "#fff"} stroke={isFav ? "#ef4444" : "#1a1a1a"} strokeWidth="2" opacity="0.95" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={isFav ? "#ef4444" : "#1a1a1a"}>
                {(h.price / 1000).toFixed(0)}k
              </text>
              {tooltip === h.id && (
                <g>
                  <rect x={x - 70} y={y - 60} width="140" height="46" rx="8" fill="#1a1a1a" />
                  <text x={x} y={y - 39} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="600">{h.title}</text>
                  <text x={x} y={y - 24} textAnchor="middle" fontSize="10" fill="#aaa">{h.location}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(255,255,255,0.9)", borderRadius: 10, padding: "6px 12px", fontSize: 11, color: "#555" }}>
        🗺️ Tap a pin to view property • Prices in ₦/yr
      </div>
    </div>
  );
}

export default function RentApp() {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(950000);
  const [selected, setSelected] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState("grid"); // grid | map | saved
  const [tab, setTab] = useState("all"); // all | saved

  const filtered = useMemo(() => houses.filter(h => {
    const q = search.toLowerCase();
    const matchSearch = !q || h.location.toLowerCase().includes(q) || h.city.toLowerCase().includes(q) || h.title.toLowerCase().includes(q) || h.type.toLowerCase().includes(q);
    return matchSearch && h.price <= maxPrice;
  }), [search, maxPrice]);

  const displayed = tab === "saved" ? filtered.filter(h => favorites.includes(h.id)) : filtered;

  const toggleFav = (id, e) => {
    if (e) e.stopPropagation();
    setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  };

  const copyPhone = (phone) => {
    navigator.clipboard.writeText(phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const closeModal = () => { setSelected(null); setContactOpen(false); };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f4f0", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#1a1a1a" }}>
      <style>{`
        @keyframes slideUp { from { transform: translateY(100%); opacity:0 } to { transform: translateY(0); opacity:1 } }
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        .card:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(0,0,0,0.12) !important; }
        .card { transition: transform 0.18s, box-shadow 0.18s; }
        input[type=range] { accent-color: #f5c518; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e6e0", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: "#1a1a1a", color: "#fff", borderRadius: 10, padding: "6px 12px", fontWeight: 700, fontSize: 15, letterSpacing: "-0.3px" }}>🏠 RentNG</div>
            <span style={{ color: "#aaa", fontSize: 13 }}>Find your home</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {/* View toggle */}
            {["grid", "map"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600,
                background: view === v ? "#1a1a1a" : "#f0efe9", color: view === v ? "#fff" : "#555",
              }}>
                {v === "grid" ? "⊞ List" : "🗺 Map"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg,#1a1a1a 0%,#2d2d2d 100%)", padding: "36px 20px 28px" }}>
        <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800, margin: "0 0 4px", letterSpacing: "-0.5px", textAlign: "center" }}>Find your perfect rental</h1>
        <p style={{ color: "#aaa", margin: "0 0 22px", fontSize: 13, textAlign: "center" }}>Lagos · Abuja · Port Harcourt and more</p>

        <div style={{ maxWidth: 560, margin: "0 auto 18px", display: "flex", background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}>
          <div style={{ padding: "0 14px", display: "flex", alignItems: "center", color: "#888" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </div>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Lagos, Abuja, Lekki, Duplex, Studio..." style={{ flex: 1, border: "none", outline: "none", padding: "14px 0", fontSize: 15, background: "transparent" }} />
          {search && <button onClick={() => setSearch("")} style={{ border: "none", background: "none", padding: "0 14px", cursor: "pointer", color: "#888", fontSize: 18 }}>×</button>}
        </div>

        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div style={{ color: "#ccc", fontSize: 13, marginBottom: 8, textAlign: "center" }}>
            Max: <strong style={{ color: "#f5c518" }}>{formatPrice(maxPrice)}</strong>
          </div>
          <input type="range" min={30000} max={950000} step={10000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} style={{ width: "100%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", color: "#666", fontSize: 11, marginTop: 2 }}>
            <span>₦30k</span><span>₦950k</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e6e0" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", padding: "0 16px" }}>
          {[["all", `All (${filtered.length})`], ["saved", `❤️ Saved (${favorites.length})`]].map(([t, label]) => (
            <button key={t} onClick={() => setTab(t)} style={{
              border: "none", background: "none", padding: "14px 18px", cursor: "pointer",
              fontWeight: 700, fontSize: 14, color: tab === t ? "#1a1a1a" : "#999",
              borderBottom: tab === t ? "2.5px solid #1a1a1a" : "2.5px solid transparent",
              marginBottom: -1,
            }}>{label}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "20px 16px" }}>

        {view === "map" && (
          <MapView houses={displayed} favorites={favorites} onSelect={h => { setSelected(h); setContactOpen(false); }} onToggleFav={toggleFav} />
        )}

        {view === "grid" && (
          <>
            <div style={{ marginBottom: 14, color: "#666", fontSize: 13 }}>
              <strong style={{ color: "#1a1a1a" }}>{displayed.length}</strong> {tab === "saved" ? "saved" : ""} properties found
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 18 }}>
              {displayed.map(h => (
                <div key={h.id} className="card" onClick={() => { setSelected(h); setContactOpen(false); }} style={{
                  background: "#fff", borderRadius: 16, overflow: "hidden", cursor: "pointer",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #ede9e0",
                }}>
                  <div style={{ position: "relative", height: 180 }}>
                    <img src={h.photo} alt={h.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <button onClick={e => toggleFav(h.id, e)} style={{
                      position: "absolute", top: 10, right: 10,
                      background: "rgba(255,255,255,0.9)", border: "none",
                      borderRadius: "50%", width: 34, height: 34,
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    }}>
                      <HeartIcon filled={favorites.includes(h.id)} />
                    </button>
                    <div style={{ position: "absolute", bottom: 10, left: 10, background: h.available ? "#16a34a" : "#dc2626", color: "#fff", borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>
                      {h.available ? "Available" : "Taken"}
                    </div>
                    <div style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(0,0,0,0.55)", color: "#fff", borderRadius: 8, padding: "3px 10px", fontSize: 11 }}>
                      {h.type}
                    </div>
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4, letterSpacing: "-0.2px" }}>{h.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#888", fontSize: 12, marginBottom: 12 }}>
                      <PinIcon />{h.location}
                    </div>
                    <div style={{ display: "flex", gap: 14, color: "#555", fontSize: 12, marginBottom: 14 }}>
                      <span>🛏 {h.beds} bed{h.beds > 1 ? "s" : ""}</span>
                      <span>🚿 {h.baths} bath{h.baths > 1 ? "s" : ""}</span>
                      <span style={{ color: "#aaa" }}>{h.sqft} sqft</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ fontWeight: 800, fontSize: 17, color: "#1a1a1a", letterSpacing: "-0.3px" }}>{formatPrice(h.price)}</div>
                      <div style={{ background: "#f5f4f0", color: "#444", borderRadius: 8, padding: "5px 12px", fontSize: 12, fontWeight: 600 }}>View →</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {displayed.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#888" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{tab === "saved" ? "💔" : "🏚️"}</div>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>{tab === "saved" ? "No saved properties yet" : "No properties found"}</div>
            <div style={{ fontSize: 13 }}>{tab === "saved" ? "Tap the ❤️ on any listing to save it" : "Try a different search or increase your budget"}</div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(4px)", animation: "fadeIn 0.2s" }}
          onClick={closeModal}>
          <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 600, maxHeight: "92vh", overflowY: "auto", animation: "slideUp 0.28s ease" }}
            onClick={e => e.stopPropagation()}>

            <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
              <div style={{ width: 40, height: 4, borderRadius: 2, background: "#ddd" }} />
            </div>

            <div style={{ position: "relative", height: 240, margin: "12px 16px 0" }}>
              <img src={selected.photo} alt={selected.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 16 }} />
              <button onClick={closeModal} style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,0.5)", color: "#fff", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
              <button onClick={e => toggleFav(selected.id, e)} style={{ position: "absolute", top: 12, left: 12, background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HeartIcon filled={favorites.includes(selected.id)} />
              </button>
              <div style={{ position: "absolute", bottom: 12, left: 12, background: selected.available ? "#16a34a" : "#dc2626", color: "#fff", borderRadius: 8, padding: "4px 12px", fontSize: 12, fontWeight: 600 }}>
                {selected.available ? "✓ Available Now" : "✗ Not Available"}
              </div>
            </div>

            <div style={{ padding: "20px 20px 32px" }}>
              <h2 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.4px" }}>{selected.title}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#666", fontSize: 13, marginBottom: 14 }}>
                <PinIcon />{selected.location}
              </div>
              <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: "-0.5px", marginBottom: 18 }}>{formatPrice(selected.price)}</div>

              <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                {[{ label: "Bedrooms", val: selected.beds }, { label: "Bathrooms", val: selected.baths }, { label: "Sqft", val: selected.sqft }].map(s => (
                  <div key={s.label} style={{ flex: 1, background: "#f5f4f0", borderRadius: 12, padding: "12px 0", textAlign: "center" }}>
                    <div style={{ fontWeight: 800, fontSize: 18 }}>{s.val}</div>
                    <div style={{ color: "#888", fontSize: 11, marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
                {selected.tags.map(t => (
                  <span key={t} style={{ background: "#1a1a1a", color: "#fff", borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 500 }}>{t}</span>
                ))}
              </div>

              {!contactOpen ? (
                <button onClick={() => setContactOpen(true)} disabled={!selected.available} style={{
                  width: "100%", background: selected.available ? "#1a1a1a" : "#ccc", color: "#fff",
                  border: "none", borderRadius: 14, padding: "15px", fontSize: 15, fontWeight: 700,
                  cursor: selected.available ? "pointer" : "not-allowed",
                }}>
                  {selected.available ? "📞 Contact Landlord" : "Property Not Available"}
                </button>
              ) : (
                <div style={{ background: "#f5f4f0", borderRadius: 16, padding: 18 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>Landlord</div>
                  <div style={{ color: "#666", fontSize: 13, marginBottom: 14 }}>{selected.landlord}</div>

                  {/* Call */}
                  <a href={`tel:${selected.phone}`} style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    background: "#16a34a", color: "#fff", borderRadius: 12, padding: "13px",
                    fontSize: 14, fontWeight: 700, textDecoration: "none", marginBottom: 10,
                  }}>
                    📞 Call {selected.phone}
                  </a>

                  {/* WhatsApp */}
                  <a href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(selected.landlord)}%2C%20I%20am%20interested%20in%20your%20property%3A%20${encodeURIComponent(selected.title)}%20in%20${encodeURIComponent(selected.location)}.%20Is%20it%20still%20available%3F`}
                    target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      background: "#25D366", color: "#fff", borderRadius: 12, padding: "13px",
                      fontSize: 14, fontWeight: 700, textDecoration: "none", marginBottom: 10,
                    }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    WhatsApp Landlord
                  </a>

                  {/* Copy */}
                  <button onClick={() => copyPhone(selected.phone)} style={{
                    width: "100%", background: "#fff", color: "#1a1a1a",
                    border: "1.5px solid #ddd", borderRadius: 12, padding: "12px",
                    fontSize: 13, fontWeight: 600, cursor: "pointer",
                  }}>
                    {copied ? "✓ Copied!" : "📋 Copy Number"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
