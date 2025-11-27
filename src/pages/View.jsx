// src/pages/View.jsx
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useNavigate, useParams, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";

/**
 * Product detail page (View)
 *
 * Behavior:
 * - Reads product from location.state.product (recommended).
 * - If not available, tries to find product by id in localStorage keys:
 *     - vrn_cart_v1
 *     - vrn_wishlist_v1
 * - Fallback: shows a placeholder product using uploaded image path.
 * - Supports Add to Cart, Add to Wishlist, Buy Now.
 *
 * NOTE: This file uses the uploaded file path as a fallback image:
 * "/mnt/data/9d61ad67-a40c-49d4-b373-8289bc5fece6.png"
 */

const CART_KEY = "vrn_cart_v1";
const WISHLIST_KEY = "vrn_wishlist_v1";

// image you uploaded earlier — used as fallback/product image
const UPLOADED_IMAGE = "/mnt/data/9d61ad67-a40c-49d4-b373-8289bc5fece6.png";

function formatINR(amount) {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
  } catch {
    return `₹${Number(amount || 0).toFixed(2)}`;
  }
}

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function readList(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent("cart_change", { detail: { cart } }));
  } catch (err) {
    console.warn("saveCart error", err);
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("wishlist_change", { detail: { wishlist: list } }));
  } catch (err) {
    console.warn("saveWishlist error", err);
  }
}

export default function View() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // product state
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Try to resolve product:
  // 1) location.state.product (preferred)
  // 2) search in cart & wishlist localStorage
  // 3) fallback placeholder (uploaded image)
  useEffect(() => {
    if (location?.state && location.state.product) {
      setProduct(location.state.product);
      return;
    }

    // try to find by id in cart & wishlist (and optionally other saved places)
    const keysToSearch = [CART_KEY, WISHLIST_KEY];
    for (const k of keysToSearch) {
      const list = readList(k);
      const found = list.find((p) => String(p.id) === String(id));
      if (found) {
        setProduct(found);
        return;
      }
    }

    // fallback product
    setProduct({
      id: id || "fallback-1",
      title: "Rose Gold Multicolor Crystal Ring",
      price: "₹260.00",
      rating: 4.2,
      reviews: 1948,
      images: [UPLOADED_IMAGE],
      description:
        "Adjustable multicolor crystal ring. Rose gold plated finger ring with Swiss cubic zirconia accents. Ideal as a gift.",
      details: {
        "Metal": "Rose gold plated alloy",
        "Gemstone": "Cubic zirconia",
        "Size": "Adjustable",
      },
    });
  }, [id, location?.state]);

  // detect wishlist status
  useEffect(() => {
    if (!product) return;
    try {
      const list = readList(WISHLIST_KEY);
      setIsWishlisted(list.some((p) => String(p.id) === String(product.id)));
    } catch {
      setIsWishlisted(false);
    }
  }, [product]);

  // helper gallery images array
  const gallery = useMemo(() => {
    if (!product) return [UPLOADED_IMAGE];
    // accept product.images array or fallback to product.image
    if (Array.isArray(product.images) && product.images.length) return product.images;
    if (product.image) return [product.image];
    // fallback to uploaded single image
    return [UPLOADED_IMAGE];
  }, [product]);

  // Add to cart: stores full product object to cart key
  const handleAddToCart = () => {
    if (!product) return;
    try {
      const raw = localStorage.getItem(CART_KEY);
      const cart = raw ? JSON.parse(raw) : [];
      const idx = cart.findIndex((p) => String(p.id) === String(product.id));
      if (idx > -1) {
        cart[idx].quantity = (cart[idx].quantity || 1) + qty;
      } else {
        cart.push({ ...product, quantity: qty });
      }
      saveCart(cart);
      toast.success(`${product.title} added to cart`);
    } catch (err) {
      console.error(err);
      toast.error("Could not add to cart");
    }
  };

  const handleBuyNow = () => {
    // add to cart, then go to checkout
    handleAddToCart();
    navigate("/checkout");
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    try {
      const list = readList(WISHLIST_KEY);
      const exists = list.find((p) => String(p.id) === String(product.id));
      let updated;
      if (exists) {
        updated = list.filter((p) => String(p.id) !== String(product.id));
        toast.success("Removed from wishlist");
      } else {
        updated = [product, ...list];
        toast.success("Added to wishlist");
      }
      saveWishlist(updated);
      setIsWishlisted(!exists);
    } catch (err) {
      console.error(err);
      toast.error("Could not update wishlist");
    }
  };

  if (!product) {
    return <Centered><p>Loading product…</p></Centered>;
  }

  return (
    <PageWrapper>
      <div className="breadcrumb">
        <Link to="/">Jewellery</Link> &nbsp;›&nbsp; <Link to="/collections">Women</Link> &nbsp;›&nbsp; Rings
      </div>

      <div className="layout">
        {/* Left: Gallery thumbnails */}
        <div className="left">
          <div className="thumbs">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                className={`thumb-btn ${idx === activeImageIndex ? "active" : ""}`}
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`Show image ${idx + 1}`}
              >
                <img src={img} alt={`${product.title} ${idx + 1}`} onError={(e)=>e.target.src = UPLOADED_IMAGE} />
              </button>
            ))}
          </div>
        </div>

        {/* Center: Large image and product info */}
        <div className="center">
          <div className="image-large">
            <img src={gallery[activeImageIndex]} alt={product.title} onError={(e)=>e.target.src = UPLOADED_IMAGE} />
          </div>

          <div className="info">
            <h1 className="title">{product.title}</h1>

            <div className="meta-row">
              <div className="rating">
                <strong>{product.rating ?? "—"}</strong> ★ &nbsp; <span className="muted">({product.reviews ?? 0} ratings)</span>
              </div>
              <div className="sold">100+ bought in past month</div>
            </div>

            <div className="price-block">
              <div className="price">{product.price ?? formatINR(0)}</div>
              <div className="mrp muted">M.R.P: <s>{product.mrp ?? ""}</s></div>
            </div>

            <div className="offers">
              <h4>Offers</h4>
              <ul>
                <li>Upto ₹7 cashback as Amazon Pay balance</li>
                <li>Partner offers — Save up to 18% on business purchases</li>
              </ul>
            </div>

            <div className="desc">
              <h4>Product details</h4>
              <p>{product.description}</p>

              <div className="details-grid">
                {product.details && Object.entries(product.details).map(([k, v]) => (
                  <div key={k} className="detail-row">
                    <strong>{k}</strong>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: sticky buy box */}
        <aside className="right">
          <div className="buy-box">
            <div className="price-row">
              <div className="price-large">{product.price ?? formatINR(0)}</div>
              <div className="taxes muted">Inclusive of all taxes</div>
            </div>

            <div className="stock muted">In stock</div>

            <label className="qty-label">Quantity</label>
            <select value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>

            <button className="add-btn" onClick={handleAddToCart}>Add to Cart</button>
            <button className="buy-btn" onClick={handleBuyNow}>Buy Now</button>

            <div style={{ marginTop: 8 }}>
              <label style={{ display: "inline-flex", gap: 8, alignItems: "center", cursor: "pointer" }}>
                <input type="checkbox" style={{ transform: "scale(1.1)" }} />
                Add gift options
              </label>
            </div>

            <button className="wishlist-btn" onClick={handleToggleWishlist}>
              {isWishlisted ? "Remove from Wishlist" : "Add to Wish List"}
            </button>
          </div>
        </aside>
      </div>
    </PageWrapper>
  );
}

/* ----- Styles ----- */

const Centered = styled.div`
  padding: 4rem;
  text-align: center;
`;

const PageWrapper = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem;

  .breadcrumb {
    font-size: 0.9rem;
    color: #6b7280;
    margin-bottom: 1rem;
  }

  .layout {
    display: grid;
    grid-template-columns: 80px 1fr 360px;
    gap: 1.25rem;
  }

  /* left thumbnails */
  .left {
    .thumbs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .thumb-btn {
      width: 64px;
      height: 64px;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      background: white;
      cursor: pointer;
    }
    .thumb-btn.active { outline: 2px solid #2563eb; }
    .thumb-btn img { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }
  }

  /* center large image + info */
  .center {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    .image-large {
      background: #f7f7f7;
      border-radius: 8px;
      padding: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 360px;
    }
    .image-large img { max-width: 100%; max-height: 420px; object-fit: contain; }

    .info {
      .title { font-size: 1.25rem; font-weight: 700; margin: 0 0 8px; }
      .meta-row { display:flex; gap: 12px; align-items:center; color: #374151; margin-bottom: 12px; }
      .rating strong { color: #b45309; }
      .price-block { display:flex; gap: 12px; align-items:end; }
      .price { font-size: 1.25rem; color: #111827; font-weight:700; }
      .mrp { color: #6b7280; font-size: 0.9rem; }

      .offers { margin-top: 12px; }
      .offers ul { margin: 6px 0 0; padding-left: 1rem; color: #374151; }
      .desc { margin-top: 12px; color: #374151; }
      .details-grid { margin-top: 8px; display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap:8px; }
      .detail-row { display:flex; justify-content:space-between; background:#fafafa; padding:8px; border-radius:6px; font-size:0.93rem; }
    }
  }

  /* right sticky buy box */
  .right {
    .buy-box {
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e6e6e6;
      padding: 16px;
      position: sticky;
      top: 90px;
      display:flex;
      flex-direction: column;
      gap: 10px;
    }
    .price-row { display:flex; flex-direction:column; gap:4px; }
    .price-large { font-size: 1.25rem; font-weight:700; color: #111827; }
    .taxes { color: #6b7280; font-size:0.85rem; }

    .stock { color: #10b981; font-weight:600; }

    select {
      padding: 8px;
      border-radius: 6px;
      border: 1px solid #e5e7eb;
      background: #fff;
    }

    .add-btn, .buy-btn {
      padding: 10px;
      border-radius: 8px;
      font-weight:700;
      border: none;
      cursor: pointer;
    }
    .add-btn { background: #f59e0b; color: #fff; }
    .buy-btn { background: #ea580c; color: #fff; }

    .wishlist-btn {
      margin-top: 8px;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      background: #fff;
      cursor: pointer;
    }
  }

  @media (max-width: 980px) {
    .layout {
      grid-template-columns: 80px 1fr;
      grid-template-rows: auto auto;
    }
    .right { grid-column: 1 / -1; }
  }
`;
