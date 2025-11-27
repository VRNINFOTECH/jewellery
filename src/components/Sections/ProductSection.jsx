// src/components/ProductSection.jsx
import React, { useState, useMemo } from "react";

/**
 * ProductSection
 * - category buttons (All, Necklaces, Bracelets, Earrings, Rings, Mens, Mangalsutra)
 * - clicking a button filters products shown
 * - lightweight card with badge, wishlist, add-to-bag UI, price + discount
 *
 * Note: Ensure Tailwind CSS is configured and imported globally.
 */

const CATEGORIES = ["All", "Necklaces", "Bracelets", "Earrings", "Rings", "Mens", "Mangalsutra"];

const PRODUCTS = [
  {
    id: "p1",
    title: "Hearts All Over Bracelet",
    category: "Bracelets",
    img: "/mnt/data/eb8cdea4-1a9c-440c-a162-1c3d10777887.png", // your uploaded image
    price: 2229,
    compareAt: 3184,
  },
  {
    id: "p2",
    title: "Crystal Love Bangle Bracelet",
    category: "Bracelets",
    img: "https://palmonas.com/cdn/shop/files/Bracelet_3_64b139c4-f244-4927-b3e8-83ac24b5a2ce.jpg?v=1752843140&width=800",
    price: 2346,
    compareAt: 3799,
  },
  {
    id: "p3",
    title: "Athena Solitaire Hoop Earrings",
    category: "Earrings",
    img: "https://palmonas.com/cdn/shop/files/Earrings_3_ed9e9033-a5ea-4078-8512-ceb38610d296.jpg?v=1752843048&width=800",
    price: 2258,
    compareAt: 3226,
  },
  {
    id: "p4",
    title: "Diamond Affair Bracelet",
    category: "Bracelets",
    img: "https://palmonas.com/cdn/shop/files/Necklace_3_bdb451b0-0be3-4bca-9ecf-b55a20368585.jpg?v=1752843547&width=800",
    price: 2553,
    compareAt: 3647,
  },
  {
    id: "p5",
    title: "Signature Mini Hoop",
    category: "Earrings",
    img: "https://palmonas.com/cdn/shop/files/Earrings_3_ed9e9033-a5ea-4078-8512-ceb38610d296.jpg?v=1752843048&width=800",
    price: 1299,
    compareAt: 1850,
  },
  {
    id: "p6",
    title: "Classic Ring",
    category: "Rings",
    img: "https://palmonas.com/cdn/shop/files/Rings_3_6533ac4a-449a-4f35-9113-3d645faefd95.jpg?v=1752842986&width=800",
    price: 1499,
    compareAt: 2100,
  },
  {
    id: "p7",
    title: "Men's Classic Chain",
    category: "Mens",
    img: "https://palmonas.com/cdn/shop/files/mens_3_f2f42c97-8aa0-4f77-ac1a-daae794cb3b8.jpg?v=1752843223&width=800",
    price: 3299,
    compareAt: 3999,
  },
  {
    id: "p8",
    title: "Modern Mangalsutra",
    category: "Mangalsutra",
    img: "https://palmonas.com/cdn/shop/files/mangalsutra_3_9fb1859f-1120-48c6-8cfc-e3094f894274.jpg?v=1752843325&width=800",
    price: 1999,
    compareAt: 2799,
  },
];

function formatINR(n) {
  return n.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

export default function ProductSection() {
  const [active, setActive] = useState("All");
  const [wishlist, setWishlist] = useState(new Set());
  const [bagCount, setBagCount] = useState(0);

  const filtered = useMemo(() => {
    if (active === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === active);
  }, [active]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addToBag = (id) => {
    // simple add-to-bag counter - replace with your cart store
    setBagCount((c) => c + 1);
    // small UI feedback (could be improved)
    const el = document.getElementById(`addbtn-${id}`);
    if (el) {
      el.classList.add("bg-emerald-600", "text-white");
      setTimeout(() => el.classList.remove("bg-emerald-600", "text-white"), 700);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h3 className="text-center text-2xl md:text-3xl font-medium mb-6">PALMONAS TOP STYLES</h3>

      {/* Category buttons + bag count */}
      <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 border ${
              active === c ? "bg-black text-white border-black" : "bg-white text-black border-gray-300"
            } text-sm rounded-sm transition`}
            aria-pressed={active === c}
          >
            {c}
          </button>
        ))}
        <div className="ml-4 flex items-center gap-2">
          <div className="text-sm">Bag:</div>
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm">
            {bagCount}
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => {
          const off = Math.round(((p.compareAt - p.price) / p.compareAt) * 100);
          const isWish = wishlist.has(p.id);
          return (
            <article key={p.id} className="bg-white border border-gray-200 rounded-sm overflow-hidden group">
              <div className="relative">
                {/* Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-amber-100 text-amber-900 px-3 py-1 text-xs tracking-wide rounded-sm">BUY 1 GET 1</div>
                </div>

                {/* wishlist heart */}
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className="absolute left-3 bottom-3 z-20 bg-white w-9 h-9 rounded-full flex items-center justify-center shadow"
                  aria-label="wishlist"
                >
                  <svg className={`w-4 h-4 ${isWish ? "fill-rose-500 stroke-rose-500" : "stroke-current"}`} viewBox="0 0 24 24" fill="none">
                    <path d="M20.8 7.6a4.6 4.6 0 0 0-7-1.1L12 8l-1.8-1.5a4.6 4.6 0 0 0-7 1.1c-.8 1.7-.6 3.8.6 5.3l.4.5L12 21l7.8-7.6.4-.5c1.2-1.5 1.4-3.6.6-5.3z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>

                <img src={p.img} alt={p.title} className="w-full h-56 object-cover" loading="lazy" />
                {/* add to bag button overlay bottom-right */}
                <button
                  id={`addbtn-${p.id}`}
                  onClick={() => addToBag(p.id)}
                  className="absolute right-3 bottom-3 bg-white text-gray-800 px-3 py-1 rounded-full text-xs shadow"
                >
                  ADD TO BAG
                </button>
              </div>

              {/* Content */}
              <div className="p-3">
                <h4 className="text-sm md:text-base font-medium mb-2">{p.title}</h4>
                <div className="flex items-baseline gap-3">
                  <div className="text-base font-semibold">{formatINR(p.price)}</div>
                  <div className="text-sm text-gray-400 line-through">{formatINR(p.compareAt)}</div>
                  <div className="text-sm text-emerald-700">({off}%)</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
