// src/pages/Cart.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const CART_KEY = "vrn_cart_v1";
const WISHLIST_KEY = "vrn_wishlist_v1";
const COUPONS = [
  { code: "SAVE10", type: "percent", value: 10, description: "10% off" },
  { code: "FLAT50", type: "flat", value: 50, description: "₹50 Off" },
];

// USING YOUR UPLOADED FALLBACK IMAGE PATH (from conversation history)
const FALLBACK_IMAGE = "/mnt/data/45ad2e04-7a58-4d55-8d69-f28c92404576.png";

function parsePriceToNumber(price) {
  if (typeof price === "number") return price;
  if (!price) return 0;
  const onlyNum = String(price).replace(/[^0-9.-]+/g, "");
  const n = parseFloat(onlyNum);
  return Number.isFinite(n) ? n : 0;
}

function formatINR(amount) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  } catch {
    return `₹${Number(amount).toFixed(2)}`;
  }
}

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // ref to keep latest cart for event handlers without stale closures
  const cartRef = useRef(cart);
  useEffect(() => { cartRef.current = cart; }, [cart]);

  // helper to safely parse localStorage cart
  const readCartFromStorage = () => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  // Load cart on mount and wire event listeners (cart_change and storage)
  useEffect(() => {
    setCart(readCartFromStorage());

    function onCartChangeEvent(e) {
      // custom event dispatched by addcart.jsx (same-tab)
      // prefer e.detail.cart if present, else read from storage
      const incoming = (e && e.detail && e.detail.cart) ? e.detail.cart : readCartFromStorage();

      // if incoming differs from current, update; else ignore
      try {
        const currentJSON = JSON.stringify(cartRef.current || []);
        const incomingJSON = JSON.stringify(incoming || []);
        if (currentJSON !== incomingJSON) {
          setCart(incoming || []);
        }
      } catch {
        setCart(incoming || []);
      }
    }

    function onStorage(e) {
      // when other tab modifies localStorage
      if (e.key === CART_KEY) {
        const incoming = readCartFromStorage();
        try {
          const currentJSON = JSON.stringify(cartRef.current || []);
          const incomingJSON = JSON.stringify(incoming || []);
          if (currentJSON !== incomingJSON) setCart(incoming || []);
        } catch {
          setCart(incoming || []);
        }
      }
    }

    window.addEventListener("cart_change", onCartChangeEvent);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("cart_change", onCartChangeEvent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Persist cart to localStorage whenever it changes.
  // We dispatch cart_change for other components, but CartPage's own listener ignores identical payloads.
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.dispatchEvent(new CustomEvent("cart_change", { detail: { cart } }));
    } catch (err) {
      console.warn("Failed saving cart", err);
    }
  }, [cart]);

  /* ---------------- QTY Controls ---------------- */
  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: qty } : it)));
  };

  const increment = (id) => {
    setCart((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: (it.quantity || 1) + 1 } : it))
    );
  };

  const decrement = (id) => {
    setCart((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(1, (it.quantity || 1) - 1) } : it))
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((it) => it.id !== id));
    toast.success("Removed from cart");
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("Cart cleared");
  };

  /* ---------------- SAVE TO WISHLIST ---------------- */
  const saveToWishlist = (item) => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (list.some((p) => p.id === item.id)) {
        toast("Already in wishlist");
        return;
      }
      const updated = [item, ...list];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("wishlist_change", { detail: { wishlist: updated } }));
      toast.success("Saved to wishlist");
    } catch (err) {
      console.error("saveToWishlist error", err);
      toast.error("Could not save to wishlist");
    }
  };

  /* ---------------- TOTALS ---------------- */
  const subtotal = useMemo(() => {
    return cart.reduce((sum, it) => {
      const priceNum = parsePriceToNumber(it.price);
      const qty = Number(it.quantity || 1);
      return sum + priceNum * qty;
    }, 0);
  }, [cart]);

  const shipping = subtotal === 0 ? 0 : subtotal > 2000 ? 0 : 49;

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === "percent") return Math.round((subtotal * appliedCoupon.value) / 100);
    if (appliedCoupon.type === "flat") return Math.min(appliedCoupon.value, subtotal);
    return 0;
  }, [appliedCoupon, subtotal]);

  const total = Math.max(0, subtotal + shipping - discount);

  /* ---------------- COUPONS ---------------- */
  const applyCoupon = () => {
    const code = String(couponCode || "").trim().toUpperCase();
    if (!code) {
      toast.error("Enter a coupon code");
      return;
    }
    const found = COUPONS.find((c) => c.code === code);
    if (!found) {
      toast.error("Invalid coupon");
      return;
    }
    setAppliedCoupon(found);
    setCouponCode(found.code);
    toast.success(`Coupon ${found.code} applied: ${found.description}`);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("Coupon removed");
  };

  const handleCheckout = () => {
    if (!cart.length) {
      toast("Your cart is empty");
      return;
    }
    try {
      localStorage.setItem("vrn_cart_coupon", JSON.stringify(appliedCoupon || null));
    } catch {}
    navigate("/checkout");
  };

  const displayPrice = (price) => {
    if (typeof price === "string" && /[₹$]/.test(price)) return price;
    return formatINR(parsePriceToNumber(price));
  };

  return (
    <Wrapper>
      <div className="container">
        <div className="header">
          <h1>Your Cart</h1>
          <div className="header-actions">
            <Link to="/collections" className="continue">
              Continue shopping
            </Link>
            {cart.length > 0 && (
              <button className="clear" onClick={clearCart}>
                Clear cart
              </button>
            )}
          </div>
        </div>

        <div className="content">
          <div className="left">
            {cart.length === 0 ? (
              <div className="empty">
                <p>Your cart is empty.</p>
                <Link to="/collections" className="shop">
                  Shop collections
                </Link>
              </div>
            ) : (
              <div className="items">
                {cart.map((it) => {
                  const qty = it.quantity || 1;
                  const lineTotal = parsePriceToNumber(it.price) * qty;
                  return (
                    <div className="item" key={it.id}>
                      <div className="thumb">
                        <img
                          src={it.image || FALLBACK_IMAGE}
                          alt={it.title}
                          onError={(e) => {
                            try {
                              if (e?.target && e.target.src !== FALLBACK_IMAGE) e.target.src = FALLBACK_IMAGE;
                            } catch {
                              /* ignore */
                            }
                          }}
                        />
                      </div>

                      <div className="meta">
                        <div className="title">{it.title}</div>

                        <div className="meta-row">
                          <div className="price">{displayPrice(it.price)}</div>

                          <div className="qty-controls">
                            <button onClick={() => decrement(it.id)} aria-label="Decrease">−</button>
                            <input
                              type="number"
                              min="1"
                              value={qty}
                              onChange={(e) => updateQty(it.id, Math.max(1, parseInt(e.target.value || "1", 10)))}
                            />
                            <button onClick={() => increment(it.id)} aria-label="Increase">+</button>
                          </div>
                        </div>

                        <div className="line-total">{formatINR(lineTotal)}</div>

                        <div className="actions">
                          <button className="link" onClick={() => saveToWishlist(it)}>
                            Save for later
                          </button>
                          <button className="link remove" onClick={() => removeItem(it.id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="summary">
            <h3>Order summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
            </div>

            <div className="coupon-block">
              <label htmlFor="coupon">Coupon</label>
              <div className="coupon-input">
                <input
                  id="coupon"
                  value={couponCode}
                  placeholder="Enter code (e.g. SAVE10)"
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                {!appliedCoupon ? (
                  <button onClick={applyCoupon} className="apply">Apply</button>
                ) : (
                  <button onClick={removeCoupon} className="remove-coupon">Remove</button>
                )}
              </div>
              {appliedCoupon && (
                <div className="coupon-info">
                  Applied: {appliedCoupon.code} — {appliedCoupon.description}
                </div>
              )}
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>-{formatINR(discount)}</span>
            </div>

            <div className="summary-row total">
              <span>Total</span>
              <strong>{formatINR(total)}</strong>
            </div>

            <button className="checkout" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <small className="note">You will be redirected to the checkout page to complete your order.</small>

            <div className="coupons-list">
              <h4>Available coupons</h4>
              <ul>
                {COUPONS.map((c) => (
                  <li key={c.code}>
                    <strong>{c.code}</strong> — {c.description}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;

  .container {
    position: relative;
    z-index: 1;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  h1 { font-size: 1.6rem; margin: 0; }

  .header-actions {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .continue { color: #2563eb; text-decoration: none; }
  .clear { background: #ef4444; color: #fff; border: none; padding: 0.45rem 0.6rem; border-radius: 6px; cursor: pointer; }

  .content { display: flex; gap: 1.5rem; align-items: flex-start; }

  .left { flex: 1; }

  .items { background: #fff; padding: 1rem; border-radius: 8px; box-shadow: 0 6px 18px rgba(0,0,0,0.04); }

  .item { display: flex; gap: 1rem; padding: 0.75rem 0.25rem; border-bottom: 1px solid #f3f4f6; align-items: center; }
  .item:last-child { border-bottom: none; }

  .thumb { width: 120px; height: 120px; border-radius: 6px; overflow: hidden; background: #f7f7f7; display:flex; align-items:center; justify-content:center; }
  .thumb img { width:100%; height:100%; object-fit:cover; }

  .meta { flex:1; display:flex; flex-direction:column; gap:0.4rem; }

  .title { font-weight:600; }
  .meta-row { display:flex; justify-content:space-between; align-items:center; gap:1rem; }
  .price { color:#374151; font-weight:600; }

  .qty-controls { display:flex; align-items:center; gap:0.5rem; }
  .qty-controls button { width:32px; height:32px; background:#111827; color:#fff; border:none; border-radius:6px; cursor:pointer; }
  .qty-controls input { width:60px; text-align:center; padding:0.35rem; border:1px solid #e5e7eb; border-radius:6px; }

  .line-total { font-weight:700; color:#111827; margin-top:0.25rem; }
  .actions { display:flex; gap:0.6rem; margin-top:0.25rem; }
  .actions .link { background:transparent; border:none; color:#2563eb; cursor:pointer; padding:0; }
  .actions .remove { color:#ef4444; }

  aside.summary {
    width: 360px;
    background: #fff;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.04);

    position: sticky;
    top: 90px;   /* leaves room for navbar so it doesn't overlap */
    z-index: 1;
    height: fit-content;
  }

  .summary h3 { margin-top: 0; margin-bottom: 0.75rem; }
  .summary-row { display:flex; justify-content:space-between; margin-bottom:0.5rem; color:#374151; }
  .summary-row.total { font-size:1.125rem; font-weight:700; border-top:1px dashed #e5e7eb; padding-top:0.75rem; margin-top:0.5rem; }

  .coupon-block { margin:0.75rem 0; }
  .coupon-input { display:flex; gap:0.5rem; }
  .coupon-input input { flex:1; padding:0.4rem; border-radius:6px; border:1px solid #e5e7eb; }
  .coupon-input .apply, .coupon-input .remove-coupon { padding:0.4rem 0.7rem; border-radius:6px; border:none; cursor:pointer; }
  .coupon-input .apply { background:#10b981; color:#fff; }
  .coupon-input .remove-coupon { background:#ef4444; color:#fff; }

  .coupon-info { margin-top:0.4rem; font-size:0.9rem; color:#065f46; }

  .checkout { width:100%; padding:0.8rem; background:#111827; color:#fff; border:none; border-radius:8px; cursor:pointer; font-weight:700; margin-top:0.75rem; }
  .note { display:block; margin-top:0.5rem; color:#6b7280; font-size:0.875rem; }

  .coupons-list { margin-top:1rem; font-size:0.9rem; color:#374151; }
  .coupons-list ul { padding-left:1rem; margin:0.4rem 0 0 0; }

  .empty { text-align:center; padding:3rem 1rem; color:#666; }
  .shop { margin-top:0.75rem; display:inline-block; background:#111827; color:#fff; padding:0.6rem 1rem; border-radius:6px; text-decoration:none; }

  @media (max-width: 900px) {
    .content { flex-direction:column; }
    aside.summary { width:100%; position:relative; top:0; }
  }
`;
