import React, { useEffect, useState } from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import Card from "../components/UI/addcart"; 
import { Link } from "react-router-dom";

const STORAGE_KEY = "vrn_wishlist_v1";

export default function Wishlist({ initial = [], onMoveToCart }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      console.warn("Wishlist read error:", e);
      return initial;
    }
  });

  // Save on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn("Wishlist save error:", e);
    }
  }, [items]);

  const removeItem = (id) => {
    setItems((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      toast.success("Removed from wishlist");
      return updated;
    });
  };

  const clearAll = () => {
    setItems([]);
    toast.success("Wishlist cleared");
  };

  const moveToCart = (item) => {
    if (onMoveToCart) onMoveToCart(item);
    removeItem(item.id);
    toast.success(`${item.title} moved to cart`);
  };

  return (
    <Wrapper>
      <div className="header">
        <h2 className="title">Your Wishlist</h2>

        <div className="actions">
          <Link to="/collections" className="browse">Continue shopping</Link>

          {items.length > 0 && (
            <button className="clear" onClick={clearAll}>Clear all</button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="empty">
          <p>Your wishlist is empty.</p>
          <Link to="/collections" className="btn">
            Browse collections
          </Link>
        </div>

      ) : (
        <div className="grid">
          {items.map((product) => (
            <div key={product.id} className="card-wrap">

              {/* Updated: Card now takes FULL product */}
              <Card product={product} />

              <div className="card-actions">
                <button className="btn-move" onClick={() => moveToCart(product)}>
                  Move to cart
                </button>

                <button className="btn-remove" onClick={() => removeItem(product.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .title {
    font-size: 1.6rem;
    font-weight: 700;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .browse {
    text-decoration: none;
    color: #2563eb;
  }

  .clear {
    background: #111827;
    color: white;
    padding: 0.45rem 0.75rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }

  .empty {
    text-align: center;
    padding: 3rem 1rem;
    color: #666;
  }

  .empty .btn {
    margin-top: 1rem;
    display: inline-block;
    background: #2563eb;
    color: white;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    text-decoration: none;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.25rem;
  }

  .card-wrap {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .card-actions {
    display: flex;
    gap: 0.5rem;
  }

  .btn-move {
    background: #10b981;
    color: white;
    border: none;
    padding: 0.45rem 0.6rem;
    border-radius: 6px;
    cursor: pointer;
  }

  .btn-remove {
    background: transparent;
    border: 1px solid #e5e7eb;
    padding: 0.45rem 0.6rem;
    border-radius: 6px;
    cursor: pointer;
  }
`;
