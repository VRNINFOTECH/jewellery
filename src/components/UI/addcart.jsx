import React, { useState, useEffect } from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import UIButton from "./UIButton";
import { FiHeart } from "react-icons/fi";

const CART_KEY = "vrn_cart_v1";
const WISHLIST_KEY = "vrn_wishlist_v1";
const FALLBACK_IMAGE = "/fallback.jpg";

/* ---------------------- CART STORAGE ---------------------- */
function addToCartLS(product) {
  if (!product || !product.id) {
    console.warn("Invalid product add to cart:", product);
    return false;
  }

  try {
    const raw = localStorage.getItem(CART_KEY);
    const cart = raw ? JSON.parse(raw) : [];

    const idx = cart.findIndex((c) => c.id === product.id);
    if (idx > -1) cart[idx].quantity = (cart[idx].quantity || 1) + 1;
    else cart.push({ ...product, quantity: 1 });

    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    window.dispatchEvent(
      new CustomEvent("cart_change", { detail: { cart } })
    );

    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

/* ---------------------- WISHLIST STORAGE ---------------------- */
function readWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function toggleWishlistLS(product) {
  try {
    const list = readWishlist();
    const exists = list.find((p) => p.id === product.id);

    let updated;
    if (exists) {
      updated = list.filter((p) => p.id !== product.id);
    } else {
      updated = [...list, product];
    }

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));

    window.dispatchEvent(
      new CustomEvent("wishlist_change", { detail: { wishlist: updated } })
    );

    return updated;
  } catch (err) {
    return null;
  }
}

/* ---------------------- MAIN COMPONENT ---------------------- */
export default function Card({ product }) {
  if (!product) return null; // safety

  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const list = readWishlist();
    setIsWishlisted(list.some((p) => p.id === product.id));
  }, [product.id]);

  const addToCart = () => {
    const success = addToCartLS(product);
    if (success) toast.success(`${product.title} added to cart`);
    else toast.error("Failed to add to cart");
  };

  const toggleWishlist = () => {
    const updated = toggleWishlistLS(product);
    const added = updated.some((p) => p.id === product.id);

    setIsWishlisted(added);
    toast.success(added ? "Added to wishlist" : "Removed from wishlist");
  };

  return (
    <Wrapper>
      <div className="card">
        {/* Wishlist icon */}
        <button className="wishlist-btn" onClick={toggleWishlist}>
          <FiHeart size={18} color={isWishlisted ? "red" : "black"} />
        </button>

        {/* Image */}
        <div className="image">
          <img
            src={product.image || FALLBACK_IMAGE}
            alt={product.title}
            onError={(e) => (e.target.src = FALLBACK_IMAGE)}
          />
        </div>

        {/* Title + Price */}
        <div className="info">
          <div className="title">{product.title}</div>
          <div className="price">{product.price}</div>
        </div>

        {/* View & Wishlist Buttons */}
        <div className="actions">
          <Link to={`/product/${product.id}`} className="no-decoration">
            <UIButton className="small">View</UIButton>
          </Link>

          <UIButton onClick={toggleWishlist} className="ghost small">
            <FiHeart size={14} color={isWishlisted ? "red" : "currentColor"} />
            {isWishlisted ? "Saved" : "Wishlist"}
          </UIButton>
        </div>
      </div>

      {/* Add to cart button */}
      <button className="add-to-cart" onClick={addToCart}>
        Add to Cart
      </button>
    </Wrapper>
  );
}

/* ---------------------- STYLES ---------------------- */
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 13em;
  align-items: center;
  margin-bottom: 2.8rem;

  .card {
    position: relative;
    width: 100%;
    height: 18em;
    background: #fff;
    border-radius: 10px;
    padding: 0.6em;
    box-shadow: 0px 2px 14px rgba(0,0,0,0.12);
  }

  .wishlist-btn {
    position: absolute;
    right: 8px;
    top: 8px;
    background: white;
    padding: 6px;
    border-radius: 50%;
    box-shadow: 0 1px 5px rgba(0,0,0,0.1);
    cursor: pointer;
  }

  .image {
    width: 100%;
    height: 65%;
    background: #f3f3f3;
    border-radius: 6px;
    overflow: hidden;
  }

  .image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .info {
    margin-top: 5px;
  }

  .title {
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
  }

  .price {
    font-size: 0.9rem;
    margin-top: 4px;
    font-weight: bold;
  }

  .actions {
    display: flex;
    justify-content: space-between;
    margin-top: 8px;
  }

  .add-to-cart {
    width: 90%;
    margin-top: 10px;
    padding: 0.6rem;
    background: black;
    color: white;
    border: none;
    border-radius: 8px;
    opacity: 0;
    transform: translateY(8px);
    transition: 0.25s ease;
  }

  &:hover .add-to-cart {
    opacity: 1;
    transform: translateY(0);
  }

  .no-decoration {
    text-decoration: none;
  }
`;
