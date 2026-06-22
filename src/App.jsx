import { useState, useEffect, useRef } from "react";
import {
  ShoppingBag, X, Plus, Minus, Heart, LogIn, Package,
  CheckCircle, ArrowLeft, Phone, MapPin, Clock, Trash2,
  ChevronDown, Search, Star, LayoutDashboard, LogOut, Filter
} from "lucide-react";

// ── Store config ─────────────────────────────────────────────────────────────
const STORE = {
  name: "Petal & Yarn",
  tagline: "Handmade crochet, stitched with love",
  pickup: "Seishincho 1-23, Kojimacho, Edogawa, Tokyo – 134 0087",
  contact: "+91 98765 43210",
  hours: "Mon – Sat: 10 AM – 7 PM   ·   Sun: 11 AM – 5 PM",
  instagram: "@petal.and.yarn",
};
const ADMIN = { user: "admin", pass: "crochet2024" };

// ── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg: "#FDF4FA",
  bgCard: "#FFFAFD",
  bgSection: "#F9EEF7",
  pink: "#D9619A",
  pinkHover: "#C4507F",
  pinkLight: "#FAD6EA",
  pinkPale: "#FFF0F7",
  mauve: "#B96FA0",
  lavender: "#EDE0F6",
  lavenderpale: "#F7F2FC",
  text: "#2E1125",
  textMid: "#6B3A58",
  muted: "#9E6A88",
  border: "#F0D5E8",
  borderMid: "#E0B8D4",
  success: "#4CAF7D",
  warn: "#F0A500",
  white: "#FFFFFF",
  cream: "#FFF8FC",
};

// ── Products ─────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1,  name: "Daisy Tote Bag",       price: 850,  cat: "Bags",        emoji: "🌼", tag: "Bestseller", desc: "Handwoven tote with daisy motifs — your everyday companion for market runs and beach days." },
  { id: 2,  name: "Pastel Bucket Hat",    price: 650,  cat: "Hats",        emoji: "🎀", tag: "New",        desc: "Soft pastel crochet bucket hat, one size fits most. Ultra-Instagrammable!" },
  { id: 3,  name: "Strawberry Keychain",  price: 150,  cat: "Keychains",   emoji: "🍓", tag: "",           desc: "Adorable amigurumi strawberry keychain — carry a little sweetness everywhere." },
  { id: 4,  name: "Cloud Scrunchie Set",  price: 200,  cat: "Accessories", emoji: "☁️", tag: "New",        desc: "Set of 3 fluffy cloud-shaped scrunchies. Pillow-soft and dreamy." },
  { id: 5,  name: "Bunny Plushie",        price: 950,  cat: "Plushies",    emoji: "🐰", tag: "Bestseller", desc: "Hand-stuffed amigurumi bunny stitched with love — a perfect gift for anyone." },
  { id: 6,  name: "Market Mesh Bag",      price: 700,  cat: "Bags",        emoji: "🧺", tag: "",           desc: "Open-weave mesh bag that stretches as much as you need. Perfect for grocery runs." },
  { id: 7,  name: "Floral Headband",      price: 300,  cat: "Accessories", emoji: "🌸", tag: "New",        desc: "Delicate flower-embellished crochet headband to crown every day with joy." },
  { id: 8,  name: "Bear Ear Beanie",      price: 550,  cat: "Hats",        emoji: "🐻", tag: "",           desc: "Stay cozy in this plush beanie with little bear ears — cute in all seasons." },
  { id: 9,  name: "Sunflower Coaster Set",price: 350,  cat: "Home",        emoji: "🌻", tag: "",           desc: "Set of 4 sunflower coasters to brighten any coffee table instantly." },
  { id: 10, name: "Mini Teddy Keychain",  price: 180,  cat: "Keychains",   emoji: "🧸", tag: "",           desc: "Tiny stuffed teddy keychain. Customisable colours on request!" },
  { id: 11, name: "Rainbow Cardigan",     price: 2200, cat: "Clothing",    emoji: "🌈", tag: "Premium",    desc: "Vibrant hand-crocheted open-front cardigan — a wearable work of art." },
  { id: 12, name: "Heart Coin Purse",     price: 380,  cat: "Bags",        emoji: "💜", tag: "",           desc: "Sweet heart-shaped coin purse with zipper closure — for all your little treasures." },
  { id: 13, name: "Mushroom Hair Clip",   price: 120,  cat: "Accessories", emoji: "🍄", tag: "New",        desc: "Handmade crochet mushroom clip that adds a cottagecore touch to any hairstyle." },
  { id: 14, name: "Starfish Beach Bag",   price: 780,  cat: "Bags",        emoji: "⭐", tag: "",           desc: "Boho-style crochet beach bag with starfish detail, big enough for a towel and sunscreen." },
  { id: 15, name: "Cat Ear Headband",     price: 250,  cat: "Accessories", emoji: "🐱", tag: "Bestseller", desc: "Soft padded cat-ear headband — the accessory your selfies have been waiting for." },
];

const ALL_CATS = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
const fmt = n => `₹${n.toLocaleString("en-IN")}`;
const genId = () => `PY-${Math.floor(100000 + Math.random() * 900000)}`;

const loadOrders = () => {
  try { return JSON.parse(localStorage.getItem("py_orders") || "[]"); } catch { return []; }
};
const saveOrders = (o) => { try { localStorage.setItem("py_orders", JSON.stringify(o)); } catch {} };

// ── Tag Badge ────────────────────────────────────────────────────────────────
const TagBadge = ({ tag }) => {
  if (!tag) return null;
  const map = {
    Bestseller: { bg: "#FFF0CC", color: "#8A5F00", border: "#F5D07A" },
    New: { bg: "#D4F5E3", color: "#1A6640", border: "#80D9A6" },
    Premium: { bg: C.lavender, color: "#6330A0", border: "#C8A8E8" },
  };
  const s = map[tag] || { bg: C.pinkLight, color: C.mauve, border: C.borderMid };
  return (
    <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`, letterSpacing: 0.5 }}>
      {tag.toUpperCase()}
    </span>
  );
};

// ── StarRating ───────────────────────────────────────────────────────────────
const FiveStars = () => (
  <div style={{ display: "flex", gap: 1 }}>
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={11} fill="#F5C842" stroke="#F5C842" />
    ))}
  </div>
);

// ── Button ───────────────────────────────────────────────────────────────────
const Btn = ({ children, onClick, style = {}, disabled }) => (
  <button onClick={onClick} disabled={disabled} style={{
    background: `linear-gradient(135deg, ${C.pink}, ${C.mauve})`,
    color: "#fff", border: "none", borderRadius: 14, padding: "12px 22px",
    fontSize: 14, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1, fontFamily: "'Playfair Display', serif",
    transition: "opacity .2s, transform .15s",
    ...style,
  }}
  onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-1px)"; }}
  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
  >
    {children}
  </button>
);

// ── Input ────────────────────────────────────────────────────────────────────
const Input = ({ label, required, error, ...rest }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 600, color: C.muted, display: "block", marginBottom: 6 }}>
      {label}{required && " *"}
    </label>}
    <input {...rest} style={{
      width: "100%", padding: "11px 14px", borderRadius: 12,
      border: `1.5px solid ${error ? "#E05555" : C.border}`, fontSize: 14, color: C.text,
      background: C.cream, outline: "none", boxSizing: "border-box",
      fontFamily: "'DM Sans', sans-serif", transition: "border-color .2s",
    }}
    onFocus={e => { e.currentTarget.style.borderColor = C.pink; }}
    onBlur={e => { e.currentTarget.style.borderColor = error ? "#E05555" : C.border; }}
    />
    {error && <div style={{ color: "#E05555", fontSize: 11, marginTop: 4 }}>{error}</div>}
  </div>
);

// ── ProductCard ──────────────────────────────────────────────────────────────
const ProductCard = ({ product, onAdd }) => {
  const [liked, setLiked] = useState(false);
  const [flash, setFlash] = useState(false);
  const ref = useRef();

  const handleAdd = () => {
    onAdd(product);
    setFlash(true);
    setTimeout(() => setFlash(false), 1200);
  };

  return (
    <div ref={ref} style={{
      background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 22,
      overflow: "hidden", transition: "transform .2s, box-shadow .2s",
      display: "flex", flexDirection: "column",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(180,90,140,0.13)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Emoji panel */}
      <div style={{ position: "relative", background: `linear-gradient(145deg, ${C.pinkPale}, ${C.lavenderpale})`,
        height: 158, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 68 }}>
        {product.emoji}
        <button onClick={() => setLiked(l => !l)} style={{
          position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,.75)",
          backdropFilter: "blur(4px)", border: "none", borderRadius: "50%",
          width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Heart size={14} fill={liked ? C.pink : "none"} stroke={liked ? C.pink : C.muted} />
        </button>
        {product.tag && (
          <div style={{ position: "absolute", top: 10, left: 10 }}><TagBadge tag={product.tag} /></div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, letterSpacing: 1.2, marginBottom: 3 }}>{product.cat.toUpperCase()}</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ marginBottom: 6 }}><FiveStars /></div>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.55, flex: 1, marginBottom: 12 }}>{product.desc}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: C.textMid }}>{fmt(product.price)}</span>
          <button onClick={handleAdd} style={{
            background: flash ? C.success : C.pink,
            color: "#fff", border: "none", borderRadius: 12, padding: "8px 14px",
            fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "background .3s",
          }}>
            {flash ? "✓ Added!" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── CartSidebar ──────────────────────────────────────────────────────────────
const CartSidebar = ({ cart, open, onClose, onUpdate, onRemove, onCheckout }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {open && (
        <div onClick={onClose} style={{
          position: "fixed", inset: 0, background: "rgba(40,10,30,.38)",
          zIndex: 98, backdropFilter: "blur(3px)",
        }} />
      )}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 390,
        background: C.white, zIndex: 99,
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform .36s cubic-bezier(.4,0,.2,1)",
        boxShadow: open ? "-6px 0 32px rgba(180,90,140,.15)" : "none",
        display: "flex", flexDirection: "column",
      }}>
        {/* Header */}
        <div style={{ padding: "20px 22px 16px", borderBottom: `1px solid ${C.border}`,
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.text }}>
              Your Bag 🧶
            </div>
            {count > 0 && <div style={{ fontSize: 12, color: C.muted, marginTop: 1 }}>{count} item{count !== 1 ? "s" : ""}</div>}
          </div>
          <button onClick={onClose} style={{ background: C.bgSection, border: "none", borderRadius: "50%",
            width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} stroke={C.textMid} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 22px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "70px 0", color: C.muted }}>
              <div style={{ fontSize: 52, marginBottom: 14 }}>🛍️</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: C.textMid }}>Your bag is empty</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>Browse the collection and add something lovely!</div>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 12, paddingBottom: 14, marginBottom: 14,
              borderBottom: `1px solid ${C.border}` }}>
              <div style={{ width: 56, height: 56, background: `linear-gradient(135deg, ${C.pinkPale}, ${C.lavenderpale})`,
                borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, flexShrink: 0 }}>
                {item.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 2, whiteSpace: "nowrap",
                  overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
                <div style={{ fontSize: 13, color: C.pink, fontWeight: 700, marginBottom: 6 }}>{fmt(item.price)}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => onUpdate(item.id, -1)} style={{ background: C.border, border: "none",
                    borderRadius: 7, width: 24, height: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Minus size={11} stroke={C.textMid} />
                  </button>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text, minWidth: 18, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => onUpdate(item.id, 1)} style={{ background: C.pinkLight, border: "none",
                    borderRadius: 7, width: 24, height: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Plus size={11} stroke={C.pink} />
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between" }}>
                <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}>
                  <Trash2 size={14} stroke={C.muted} />
                </button>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{fmt(item.price * item.qty)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "16px 22px 22px", borderTop: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: C.muted }}>Subtotal</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: C.textMid }}>{fmt(total)}</span>
            </div>
            <div style={{ fontSize: 11, color: C.muted, textAlign: "center", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
              <span>💝 Cash on delivery · Pickup in-store only</span>
            </div>
            <Btn onClick={onCheckout} style={{ width: "100%", padding: 15, fontSize: 15 }}>
              Place Order ✨
            </Btn>
          </div>
        )}
      </div>
    </>
  );
};

// ── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = ({ cartCount, onCartOpen, onAdmin }) => (
  <nav style={{
    position: "sticky", top: 0, zIndex: 50,
    background: "rgba(253,244,250,.94)", backdropFilter: "blur(12px)",
    borderBottom: `1px solid ${C.border}`, padding: "0 24px",
  }}>
    <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 62 }}>
      <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 26, color: C.pink, letterSpacing: .5, display: "flex", alignItems: "center", gap: 8 }}>
        🧶 {STORE.name}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onAdmin} style={{ background: "none", border: `1.5px solid ${C.border}`, borderRadius: 10,
          padding: "7px 14px", fontSize: 12, fontWeight: 600, color: C.muted, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6, transition: "border-color .2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = C.pink}
          onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
        >
          <LogIn size={13} /> Admin
        </button>
        <button onClick={onCartOpen} style={{ background: C.pink, border: "none", borderRadius: 12,
          padding: "9px 17px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 7, transition: "background .2s" }}
          onMouseEnter={e => e.currentTarget.style.background = C.pinkHover}
          onMouseLeave={e => e.currentTarget.style.background = C.pink}
        >
          <ShoppingBag size={16} />
          Bag
          {cartCount > 0 && (
            <span style={{ background: "#fff", color: C.pink, borderRadius: "50%",
              width: 20, height: 20, fontSize: 11, fontWeight: 800,
              display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  </nav>
);

// ── Hero ─────────────────────────────────────────────────────────────────────
const Hero = ({ onShop }) => (
  <div style={{ background: `linear-gradient(160deg, ${C.pinkPale} 0%, ${C.lavenderpale} 40%, #ECF4FF 100%)`,
    padding: "72px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
    {/* decorative blobs */}
    <div style={{ position: "absolute", top: -60, left: -60, width: 260, height: 260,
      borderRadius: "50%", background: C.pinkLight, opacity: .35 }} />
    <div style={{ position: "absolute", bottom: -80, right: -40, width: 320, height: 320,
      borderRadius: "50%", background: C.lavender, opacity: .4 }} />
    <div style={{ position: "relative", maxWidth: 620, margin: "0 auto" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.pink, letterSpacing: 2.5, marginBottom: 14 }}>HANDMADE WITH ♡</div>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 50, fontWeight: 700, color: C.text,
        lineHeight: 1.18, marginBottom: 18 }}>
        Crochet that wraps<br /><em style={{ color: C.pink }}>you in warmth</em>
      </h1>
      <p style={{ fontSize: 16, color: C.muted, lineHeight: 1.75, marginBottom: 32 }}>
        Every stitch tells a little story — totes, hats, plushies &amp; more,<br />
        all lovingly handmade in Bangalore. 🌸
      </p>
      <Btn onClick={onShop} style={{ padding: "14px 32px", fontSize: 15 }}>
        Shop the Collection ↓
      </Btn>
      <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 28, flexWrap: "wrap" }}>
        {["100% Handmade 🤲", "Cash on Delivery 💛", "50+ Unique Designs ✨"].map(b => (
          <div key={b} style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>{b}</div>
        ))}
      </div>
    </div>
  </div>
);

// ── Shop Page ────────────────────────────────────────────────────────────────
const ShopPage = ({ cartCount, onCartOpen, onAdmin, onAddToCart }) => {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const gridRef = useRef();

  const filtered = PRODUCTS.filter(p =>
    (cat === "All" || p.cat === cat) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar cartCount={cartCount} onCartOpen={onCartOpen} onAdmin={onAdmin} />
      <Hero onShop={() => gridRef.current?.scrollIntoView({ behavior: "smooth" })} />

      {/* Shop grid section */}
      <div ref={gridRef} style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 24px 80px" }}>
        {/* Controls */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginBottom: 36, justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: C.text, margin: 0 }}>The Collection</h2>
          <div style={{ position: "relative" }}>
            <Search size={14} stroke={C.muted} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
              style={{ paddingLeft: 34, paddingRight: 14, paddingTop: 9, paddingBottom: 9,
                borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 13, color: C.text,
                background: C.cream, outline: "none", width: 200 }} />
          </div>
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
          {ALL_CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "7px 18px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: `1.5px solid ${cat === c ? C.pink : C.border}`,
              background: cat === c ? C.pink : "transparent",
              color: cat === c ? "#fff" : C.muted,
              transition: "all .18s",
            }}>
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: C.muted }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🔍</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: C.textMid }}>Nothing found</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Try a different search or category</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 22 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={onAddToCart} />)}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ background: C.textMid, color: "rgba(255,255,255,.75)", textAlign: "center", padding: "28px 24px" }}>
        <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 24, color: "#fff", marginBottom: 6 }}>{STORE.name}</div>
        <div style={{ fontSize: 13, marginBottom: 4 }}>{STORE.pickup}</div>
        <div style={{ fontSize: 13 }}>{STORE.contact}  ·  {STORE.instagram}</div>
        <div style={{ fontSize: 11, marginTop: 14, opacity: .45 }}>Handmade with love 💕 · Cash on Delivery only</div>
      </div>
    </div>
  );
};

// ── Checkout Page ────────────────────────────────────────────────────────────
const CheckoutPage = ({ cart, onBack, onPlace }) => {
  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const [errors, setErrors] = useState({});
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit Indian mobile number";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onPlace({ ...form, name: form.name.trim(), phone: form.phone.trim() });
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif", padding: "0 0 60px" }}>
      <div style={{ background: `linear-gradient(135deg, ${C.pink}, ${C.mauve})`, padding: "18px 24px" }}>
        <div style={{ maxWidth: 580, margin: "0 auto", display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,.2)", border: "none", borderRadius: "50%",
            width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ArrowLeft size={16} stroke="#fff" />
          </button>
          <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 22, color: "#fff" }}>{STORE.name}</div>
        </div>
      </div>

      <div style={{ maxWidth: 580, margin: "0 auto", padding: "36px 20px 0" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: C.text, marginBottom: 6 }}>
          Almost there! 🌸
        </h2>
        <p style={{ color: C.muted, fontSize: 14, marginBottom: 30, lineHeight: 1.6 }}>
          Just a few details and your order is confirmed. We'll have everything ready for pickup!
        </p>

        {/* Order summary */}
        <div style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 20, padding: 22, marginBottom: 22 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: C.text, marginBottom: 14 }}>
            Order Summary
          </div>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13,
              color: C.text, padding: "5px 0", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span>{item.emoji}</span>
                <span>{item.name} × {item.qty}</span>
              </span>
              <span style={{ fontWeight: 600 }}>{fmt(item.price * item.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: `1.5px solid ${C.border}`, marginTop: 12, paddingTop: 12,
            display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>Total (COD)</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: C.textMid }}>
              {fmt(total)}
            </span>
          </div>
        </div>

        {/* Form */}
        <div style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 20, padding: 22, marginBottom: 22 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: C.text, marginBottom: 18 }}>
            Your Details
          </div>
          <Input label="Full Name" required value={form.name} error={errors.name}
            onChange={e => { setForm(p => ({...p, name: e.target.value})); setErrors(p => ({...p, name: ""})); }}
            placeholder="e.g. Pavana Chinthapally" />
          <Input label="Mobile Number" required value={form.phone} error={errors.phone} maxLength={10}
            onChange={e => { setForm(p => ({...p, phone: e.target.value.replace(/\D/,"")})); setErrors(p => ({...p, phone: ""})); }}
            placeholder="11-digit number (no country code)" />
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.muted, display: "block", marginBottom: 6 }}>
              Special Note (optional)
            </label>
            <textarea value={form.note} onChange={e => setForm(p => ({...p, note: e.target.value}))}
              placeholder="Colour requests, customisations, gift messages…"
              rows={3} style={{ width: "100%", padding: "11px 14px", borderRadius: 12,
                border: `1.5px solid ${C.border}`, fontSize: 14, color: C.text, background: C.cream,
                outline: "none", boxSizing: "border-box", resize: "vertical",
                fontFamily: "'DM Sans', sans-serif" }} />
          </div>
        </div>

        {/* COD notice */}
        <div style={{ background: "#FFF8E1", border: "1.5px solid #F5D07A", borderRadius: 16, padding: "14px 18px", marginBottom: 26 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 22 }}>💛</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#7A5200", marginBottom: 3 }}>Cash on Delivery</div>
              <div style={{ fontSize: 12, color: "#7A5200", lineHeight: 1.6 }}>
                No advance payment needed. Bring <strong>{fmt(total)} cash</strong> when you come to pick up your order. We accept cash only.
              </div>
            </div>
          </div>
        </div>

        <Btn onClick={submit} style={{ width: "100%", padding: 16, fontSize: 16 }}>
          Confirm My Order 💌
        </Btn>
      </div>
    </div>
  );
};

// ── Confirmation Page ────────────────────────────────────────────────────────
const ConfirmationPage = ({ order, onShopMore }) => (
  <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif",
    display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
    <div style={{ maxWidth: 520, width: "100%", textAlign: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 12 }}>🎉</div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, color: C.text, marginBottom: 8 }}>
        Order Confirmed!
      </h2>
      <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
        Yay! We've got your order, {order.customer.name.split(" ")[0]}! 💕<br />
        Come pick it up at our place and bring cash. We can't wait to see you!
      </p>

      {/* Order card */}
      <div style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 22, padding: 24, textAlign: "left", marginBottom: 18 }}>
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: 1.2, marginBottom: 4 }}>ORDER ID</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.pink, marginBottom: 18 }}>{order.id}</div>
        {order.items.map(item => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.text, padding: "5px 0" }}>
            <span>{item.emoji} {item.name} × {item.qty}</span>
            <span style={{ fontWeight: 600 }}>{fmt(item.price * item.qty)}</span>
          </div>
        ))}
        <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 10, paddingTop: 10,
          display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>Total (COD)</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: C.textMid }}>{fmt(order.total)}</span>
        </div>
      </div>

      {/* Pickup info */}
      <div style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 22, padding: 24, textAlign: "left", marginBottom: 18 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, color: C.text, marginBottom: 18 }}>
          📍 Where to Pick Up
        </div>
        {[
          { Icon: MapPin, label: "Address", val: STORE.pickup },
          { Icon: Phone, label: "Call / WhatsApp", val: STORE.contact },
          { Icon: Clock, label: "Store Hours", val: STORE.hours },
        ].map(({ Icon, label, val }) => (
          <div key={label} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            <div style={{ width: 34, height: 34, background: C.pinkPale, borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={16} stroke={C.pink} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: .8, marginBottom: 2 }}>{label.toUpperCase()}</div>
              <div style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Cash reminder */}
      <div style={{ background: "#FFF3F7", border: `1.5px solid ${C.pinkLight}`, borderRadius: 16,
        padding: "14px 18px", marginBottom: 28, fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>
        💰 Don't forget to bring <strong>{fmt(order.total)} cash</strong> when you pick up! No digital payments at this time.
      </div>

      <Btn onClick={onShopMore} style={{ padding: "13px 30px" }}>
        Shop More 🛍️
      </Btn>
    </div>
  </div>
);

// ── Admin Login ──────────────────────────────────────────────────────────────
const AdminLogin = ({ onLogin, onBack }) => {
  const [creds, setCreds] = useState({ user: "", pass: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!creds.user || !creds.pass) { setErr("Please fill in both fields."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (creds.user === ADMIN.user && creds.pass === ADMIN.pass) {
        onLogin();
      } else {
        setErr("Invalid username or password.");
      }
    }, 600);
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>🧶</div>
          <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 30, color: C.pink }}>{STORE.name}</div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: C.textMid, marginTop: 4 }}>Admin Portal</div>
        </div>
        <div style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 24, padding: 28 }}>
          <Input label="Username" value={creds.user}
            onChange={e => { setCreds(p => ({...p, user: e.target.value})); setErr(""); }}
            placeholder="admin" />
          <Input label="Password" type="password" value={creds.pass}
            onChange={e => { setCreds(p => ({...p, pass: e.target.value})); setErr(""); }}
            placeholder="••••••••" />
          {err && <div style={{ color: "#E05555", fontSize: 12, marginBottom: 12, textAlign: "center" }}>{err}</div>}
          <Btn onClick={submit} disabled={loading} style={{ width: "100%", padding: 13 }}>
            {loading ? "Signing in…" : "Sign In"}
          </Btn>
        </div>
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 13,
            display: "inline-flex", alignItems: "center", gap: 5 }}>
            <ArrowLeft size={13} /> Back to Shop
          </button>
        </div>
        <div style={{ textAlign: "center", marginTop: 8, fontSize: 11, color: C.muted, opacity: .7 }}>
          Demo credentials: admin / crochet2024
        </div>
      </div>
    </div>
  );
};

// ── Admin Dashboard ──────────────────────────────────────────────────────────
const AdminDashboard = ({ orders, onUpdate, onLogout }) => {
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const counts = {
    All: orders.length,
    Pending: orders.filter(o => o.status === "Pending").length,
    Ready: orders.filter(o => o.status === "Ready").length,
    Completed: orders.filter(o => o.status === "Completed").length,
  };
  const filtered = filter === "All" ? orders : orders.filter(o => o.status === filter);
  const revenue = orders.filter(o => o.status === "Completed").reduce((s, o) => s + o.total, 0);

  const statusStyle = {
    Pending:   { bg: "#FFF3CD", color: "#7A5500", border: "#F5D07A" },
    Ready:     { bg: "#D0EAFF", color: "#0A4080", border: "#88CAFF" },
    Completed: { bg: "#D4EDDA", color: "#135528", border: "#82CDAA" },
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif" }}>
      {/* Top bar */}
      <div style={{ background: `linear-gradient(135deg, ${C.pink}, ${C.mauve})`, padding: "18px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 24, color: "#fff" }}>{STORE.name}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.8)", marginTop: 1 }}>Admin Dashboard · Orders</div>
          </div>
          <button onClick={onLogout} style={{ background: "rgba(255,255,255,.2)", border: "1.5px solid rgba(255,255,255,.4)",
            color: "#fff", borderRadius: 10, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6 }}>
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "30px 20px 60px" }}>
        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 32 }}>
          {[
            { label: "Total Orders", value: counts.All, emoji: "📦" },
            { label: "Pending", value: counts.Pending, emoji: "⏳" },
            { label: "Ready for Pickup", value: counts.Ready, emoji: "✅" },
            { label: "Completed", value: counts.Completed, emoji: "🎀" },
            { label: "Revenue Collected", value: fmt(revenue), emoji: "💰" },
          ].map(s => (
            <div key={s.label} style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 18,
              padding: "18px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{s.emoji}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: C.textMid }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter pills */}
        <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: C.muted, fontWeight: 600, marginRight: 4 }}>Filter:</span>
          {["All", "Pending", "Ready", "Completed"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: `1.5px solid ${filter === f ? C.pink : C.border}`,
              background: filter === f ? C.pink : "transparent",
              color: filter === f ? "#fff" : C.muted,
            }}>
              {f} ({counts[f] ?? filtered.length})
            </button>
          ))}
        </div>

        {/* Order list */}
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: C.text, marginBottom: 16 }}>
          {filter} Orders
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.muted, fontWeight: 400, marginLeft: 8 }}>
            ({filtered.length})
          </span>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: C.muted }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>📭</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: C.textMid }}>
              {orders.length === 0 ? "No orders yet — share your shop link!" : "No orders in this category"}
            </div>
          </div>
        ) : filtered.map(order => (
          <div key={order.id} style={{ background: C.bgCard, border: `1.5px solid ${C.border}`, borderRadius: 20,
            marginBottom: 12, overflow: "hidden" }}>
            {/* Row header */}
            <div onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
              style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14,
                background: expandedId === order.id ? C.pinkPale : "transparent",
                transition: "background .15s" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: C.text, fontSize: 15 }}>
                    {order.id}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20,
                    background: statusStyle[order.status].bg,
                    color: statusStyle[order.status].color,
                    border: `1px solid ${statusStyle[order.status].border}` }}>
                    {order.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>
                  <strong style={{ color: C.textMid }}>{order.customer.name}</strong>
                  {" · "}{order.customer.phone}{" · "}{order.date}
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: C.textMid }}>
                  {fmt(order.total)}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>{order.items.length} item{order.items.length !== 1 ? "s" : ""}</div>
              </div>
              <ChevronDown size={16} stroke={C.muted} style={{ flexShrink: 0, transition: "transform .2s",
                transform: expandedId === order.id ? "rotate(180deg)" : "rotate(0)" }} />
            </div>

            {/* Expanded */}
            {expandedId === order.id && (
              <div style={{ borderTop: `1px solid ${C.border}`, padding: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 18 }}>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: .8, marginBottom: 10 }}>CUSTOMER INFO</div>
                    <div style={{ fontSize: 13, color: C.text, marginBottom: 5 }}><strong>Name:</strong> {order.customer.name}</div>
                    <div style={{ fontSize: 13, color: C.text, marginBottom: 5 }}><strong>Phone:</strong> {order.customer.phone}</div>
                    {order.customer.note && (
                      <div style={{ fontSize: 13, color: C.text }}>
                        <strong>Note:</strong> <em style={{ color: C.textMid }}>{order.customer.note}</em>
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, letterSpacing: .8, marginBottom: 10 }}>ITEMS ORDERED</div>
                    {order.items.map(item => (
                      <div key={item.id} style={{ fontSize: 13, color: C.text, marginBottom: 5 }}>
                        {item.emoji} {item.name} × {item.qty} —{" "}
                        <strong style={{ color: C.textMid }}>{fmt(item.price * item.qty)}</strong>
                      </div>
                    ))}
                    <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 8, paddingTop: 8,
                      fontSize: 13, fontWeight: 700, color: C.text }}>
                      Total: <span style={{ color: C.textMid }}>{fmt(order.total)}</span> (Cash)
                    </div>
                  </div>
                </div>
                {/* Status buttons */}
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>Update status:</span>
                  {["Pending", "Ready", "Completed"].map(s => (
                    <button key={s} onClick={() => onUpdate(order.id, s)} style={{
                      padding: "7px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer",
                      border: `1.5px solid ${statusStyle[s].border}`,
                      background: order.status === s ? statusStyle[s].bg : "transparent",
                      color: statusStyle[s].color,
                      opacity: order.status === s ? 1 : 0.65,
                      transition: "opacity .15s",
                    }}>
                      {s === "Pending" ? "⏳" : s === "Ready" ? "✅" : "🎀"} {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("shop");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orders, setOrders] = useState(loadOrders);
  const [lastOrder, setLastOrder] = useState(null);
  const [adminIn, setAdminIn] = useState(false);

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    document.body.style.margin = "0";
    document.body.style.background = C.bg;
  }, []);

  useEffect(() => { saveOrders(orders); }, [orders]);

  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      if (ex) return prev.map(i => i.id === p.id ? {...i, qty: i.qty + 1} : i);
      return [...prev, {...p, qty: 1}];
    });
    setCartOpen(true);
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, d) => setCart(prev =>
    prev.map(i => i.id === id ? {...i, qty: Math.max(0, i.qty + d)} : i).filter(i => i.qty > 0)
  );

  const placeOrder = (formData) => {
    const order = {
      id: genId(),
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      customer: formData,
      items: [...cart],
      total: cart.reduce((s, i) => s + i.price * i.qty, 0),
      status: "Pending",
    };
    setOrders(prev => [order, ...prev]);
    setLastOrder(order);
    setCart([]);
    setCartOpen(false);
    setView("confirmation");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // View router
  if (view === "checkout")
    return <CheckoutPage cart={cart} onBack={() => setView("shop")} onPlace={placeOrder} />;

  if (view === "confirmation")
    return <ConfirmationPage order={lastOrder} onShopMore={() => setView("shop")} />;

  if (view === "admin-login")
    return <AdminLogin onLogin={() => { setAdminIn(true); setView("admin-dashboard"); }} onBack={() => setView("shop")} />;

  if (view === "admin-dashboard" && adminIn)
    return <AdminDashboard orders={orders}
      onUpdate={(id, s) => setOrders(prev => prev.map(o => o.id === id ? {...o, status: s} : o))}
      onLogout={() => { setAdminIn(false); setView("shop"); }} />;

  if (view === "admin-dashboard" && !adminIn)
    return <AdminLogin onLogin={() => { setAdminIn(true); setView("admin-dashboard"); }} onBack={() => setView("shop")} />;

  return (
    <>
      <ShopPage
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onAdmin={() => setView("admin-login")}
        onAddToCart={addToCart}
      />
      <CartSidebar
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdate={updateQty}
        onRemove={removeFromCart}
        onCheckout={() => { setCartOpen(false); setView("checkout"); }}
      />
    </>
  );
}
