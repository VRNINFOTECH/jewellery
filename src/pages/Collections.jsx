// src/pages/Collections.jsx
import React, { useMemo, useState } from "react";
import styled from "styled-components";
import Card from "../components/UI/addcart"; // ensure this path matches your project
import UIButton from "../components/UI/UIButton";
import { Link } from "react-router-dom";
import { AiOutlineHeart } from "react-icons/ai";
import toast from "react-hot-toast";

/**
 * Collections page
 * - shows many products using your Card component
 * - has search, filter (price range & category), and sort
 * - shows View and Wishlist buttons under each card
 *
 * NOTE: uses fallback image from your uploaded file:
 * /mnt/data/45ad2e04-7a58-4d55-8d69-f28c92404576.png
 */

const FALLBACK_IMAGE = "";
const CART_KEY = "vrn_cart_v1";
const WISHLIST_KEY = "vrn_wishlist_v1";

/* generate 50 sample products — you can replace with API data later */
const SAMPLE_PRODUCTS = Array.from({ length: 50 }).map((_, i) => {
  const id = 200 + i + 1;
  const categories = ["rings", "necklaces", "earrings", "bracelets", "pendants"];
  const cat = categories[i % categories.length];
  const price = 199 + ((i * 37) % 3000); // varied prices
  return {
    id,
    sku: `SKU-${id}`,
    title: `Fine Silver ${cat.charAt(0).toUpperCase() + cat.slice(1)} #${i + 1}`,
    price: `₹${price}`,
    image: `${i + 1}`,
    category: cat,
    description: `Elegant ${cat} crafted from fine silver. Item no. ${id}.`,
  };
});

export default function CollectionsPage() {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("relevance");

  // persist cart helper (used by addToCart)
  function addToCartLS(product) {
    if (!product || !product.id) return null;
    try {
      const raw = localStorage.getItem(CART_KEY);
      const cart = raw ? JSON.parse(raw) : [];
      const idx = cart.findIndex((c) => c.id === product.id);
      if (idx > -1) {
        cart[idx].quantity = (cart[idx].quantity || 1) + 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      return cart;
    } catch (err) {
      console.error("Add to cart error", err);
      return null;
    }
  }

  const addToCart = (product) => {
    const result = addToCartLS(product);
    if (result) {
      toast.success(`${product.title} added to cart`);
      // notify other same-tab listeners (Cart.jsx listens for this event)
      try {
        window.dispatchEvent(new CustomEvent("cart_change", { detail: { cart: result } }));
      } catch (err) {
        // silent fail - not critical
        console.warn("Failed to dispatch cart_change", err);
      }
      // do NOT navigate here (user asked earlier to stay on page) — if you want to navigate, change here
    } else {
      toast.error("Could not add to cart");
    }
  };

  const addToWishlist = (product) => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (list.find((p) => p.id === product.id)) {
        toast(`${product.title} is already in wishlist`);
        return;
      }
      localStorage.setItem(WISHLIST_KEY, JSON.stringify([product, ...list]));
      toast.success(`${product.title} added to wishlist`);
    } catch (err) {
      console.error("Wishlist error", err);
      toast.error("Could not add to wishlist");
    }
  };

  // parse price helper
  const parsePrice = (p) => {
    if (typeof p === "number") return p;
    if (!p) return 0;
    return Number(String(p).replace(/[^\d.-]/g, "")) || 0;
  };

  // derived filtered list
  const filtered = useMemo(() => {
    let list = products.slice();

    // text search (title, description, sku)
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (it) =>
          String(it.title || "").toLowerCase().includes(q) ||
          String(it.description || "").toLowerCase().includes(q) ||
          String(it.sku || "").toLowerCase().includes(q)
      );
    }

    // category filter
    if (category && category !== "all") {
      list = list.filter((it) => it.category === category);
    }

    // price filter
    const min = parsePrice(minPrice);
    const max = parsePrice(maxPrice);
    if (min > 0) list = list.filter((it) => parsePrice(it.price) >= min);
    if (max > 0) list = list.filter((it) => parsePrice(it.price) <= max);

    // sorting
    if (sort === "price_asc") {
      list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sort === "price_desc") {
      list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (sort === "newest") {
      list.sort((a, b) => b.id - a.id);
    } // relevance/default leaves as-is

    return list;
  }, [products, query, minPrice, maxPrice, category, sort]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  return (
    <PageWrapper>
      <div className="topbar">
        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, SKU or description..."
          />
          <button onClick={() => setQuery("")}>Clear</button>
        </div>

        <div className="filters">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All categories" : c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            placeholder="Min price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevance">Sort: Relevance</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="info">
        <div>{filtered.length} products</div>
        <div className="reset">
          <button
            onClick={() => {
              setQuery("");
              setMinPrice("");
              setMaxPrice("");
              setCategory("all");
              setSort("relevance");
            }}
          >
            Reset filters
          </button>
        </div>
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id} className="tile">
            {/* Card expects product prop and onAdd(product). It will call onAdd(product) */}
            <Card product={p} onAdd={addToCart} />

            <div className="card-actions">
              <Link to={`/product/${p.id}`} className="view">
                <UIButton className="small ghost">View</UIButton>
              </Link>

              <button
                className="wishlist"
                onClick={() => {
                  addToWishlist(p);
                }}
                aria-label={`Add ${p.title} to wishlist`}
              >
                <AiOutlineHeart style={{ width: 16, height: 16, marginRight: 6 }} />
                Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer-note">
        <div>Showing {filtered.length} products. Data is sample — replace with API when ready.</div>
        <div>Fallback image (uploaded): {FALLBACK_IMAGE}</div>
      </footer>
    </PageWrapper>
  );
}

/* styles */
const PageWrapper = styled.main`
  padding: 1.25rem;
  max-width: 1200px;
  margin: 0 auto;

  .topbar {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }

  .search {
    flex: 1;
    display: flex;
    gap: 0.5rem;
  }
  .search input {
    flex: 1;
    padding: 0.6rem;
    border-radius: 6px;
    border: 1px solid #e5e7eb;
  }
  .search button {
    padding: 0.55rem 0.8rem;
    border-radius: 6px;
    border: 1px solid #ddd;
    background: #fff;
    cursor: pointer;
  }

  .filters {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  .filters select,
  .filters input {
    padding: 0.5rem;
    border-radius: 6px;
    border: 1px solid #e5e7eb;
  }

  .info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
    color: #374151;
  }

  .grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }

  .tile {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: stretch;
  }

  .card-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
  }

  .card-actions .view { text-decoration: none; }

  .card-actions .wishlist {
    background: #fff;
    border: 1px solid #e5e7eb;
    padding: 0.45rem 0.6rem;
    border-radius: 6px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .footer-note {
    margin-top: 1.25rem;
    color: #6b7280;
    display: flex;
    justify-content: space-between;
    font-size: 0.95rem;
  }

  @media (max-width: 640px) {
    .filters { width: 100%; gap: 0.35rem; flex-wrap:wrap; }
    .topbar { gap: .5rem; }
    .grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  }
`;
