// src/pages/BestSellers.jsx
import React from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import Card from "../components/UI/addcart"; // ensure this path is correct
import UIButton from "../components/UI/UIButton";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineHeart } from "react-icons/ai";

// sample products
const SAMPLE_BESTSELLERS = [
  { id: 101, title: "Classic Leather Wallet", price: "₹49", image: "" },
  { id: 102, title: "Minimalist Wristwatch", price: "₹129", image: "" },
  { id: 103, title: "Everyday Backpack", price: "₹89", image: "" },
  { id: 104, title: "Noise-cancelling Earbuds", price: "₹149", image: "" },
  { id: 105, title: "Travel Mug", price: "₹19", image: "" },
  { id: 106, title: "Stainless Bottle", price: "₹29", image: "" },
  { id: 107, title: "Slim Sunglasses", price: "₹59", image: "" },
  { id: 108, title: "Classic Sneakers", price: "₹99", image: "" },
  { id: 109, title: "Desk Organizer", price: "₹25", image: "" },
  { id: 110, title: "USB-C Charger", price: "₹29", image: "" },
  { id: 111, title: "Wireless Mouse", price: "₹35", image: "" },
  { id: 112, title: "Comfort Tee", price: "₹22", image: "" },
];

const CART_KEY = "vrn_cart_v1";
const WISHLIST_KEY = "vrn_wishlist_v1";
// fallback image (uploaded by you)
const FALLBACK_IMAGE = "";

/**
 * Persist product to localStorage under CART_KEY.
 * - increments quantity if already present
 * - dispatches custom 'cart_change' event for same-tab updates
 */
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
    // notify same-tab listeners (Cart.jsx should listen for 'cart_change')
    window.dispatchEvent(new CustomEvent("cart_change", { detail: { cart } }));
    return cart;
  } catch (err) {
    console.error("addToCartLS error:", err);
    return null;
  }
}

export default function BestSellers({ products = SAMPLE_BESTSELLERS, onAdd }) {
  const navigate = useNavigate();

  // Add to cart and navigate to cart page
  const addToCartAndGo = (product) => {
    try {
      const cart = addToCartLS(product);
      if (!cart) throw new Error("Invalid product");
      toast.success(`${product.title} added to cart`);
      if (typeof onAdd === "function") onAdd(product);
      navigate("/cart");
    } catch (err) {
      console.error("Add to cart failed", err);
      toast.error("Could not add to cart");
    }
  };

  const addToWishlistAndGo = (product) => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      const current = raw ? JSON.parse(raw) : [];
      if (current.find((p) => p.id === product.id)) {
        toast(`${product.title} is already in your wishlist`);
        navigate("/wishlist");
        return;
      }
      localStorage.setItem(WISHLIST_KEY, JSON.stringify([product, ...current]));
      toast.success(`${product.title} added to wishlist`);
      navigate("/wishlist");
    } catch (err) {
      console.error("Wishlist save failed", err);
      toast.error("Could not add to wishlist");
    }
  };

  return (
    <Wrapper>
      <div className="header">
        <h2 className="heading">Best Sellers</h2>
      </div>

      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="product-card-wrap">
            {/* Pass the product and addToCartAndGo as onAdd (Card UI unchanged) */}
            <Card product={{ ...p, image: p.image || FALLBACK_IMAGE }} onAdd={addToCartAndGo} />

            <div className="button-row">
             
            </div>
          </div>
        ))}
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  .heading { font-size: 1.7rem; font-weight: 700; margin-bottom: 1rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1.5rem; }
  .product-card-wrap { display:flex; flex-direction:column; gap:0.6rem; align-items:stretch; }
  .button-row { display:flex; gap:0.5rem; justify-content:center; align-items:center; }
`;
