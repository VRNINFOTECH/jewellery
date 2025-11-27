import React from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import Card from "../components/UI/addcart"; // ensure this path is correct

const SAMPLE_NEW_ARRIVALS = [
  { id: 1, title: "Premium Chair", price: "$120", image: "" },
  { id: 2, title: "Smart Watch Pro", price: "$199", image: "" },
  { id: 3, title: "Noise Headphones", price: "$89", image: "" },
  { id: 4, title: "Leather Wallet", price: "$49", image: "" },
  { id: 5, title: "Running Shoes", price: "$129", image: "" },
  { id: 6, title: "Casual T-Shirt", price: "$39", image: "" },
  { id: 7, title: "Travel Backpack", price: "$149", image: "" },
  { id: 8, title: "Designer Lamp", price: "$59", image: "" },
  { id: 9, title: "Modern Table", price: "$199", image: "" },
  { id: 10, title: "Fitness Band", price: "$69", image: "" },
  { id: 11, title: "Hoodie Jacket", price: "$79", image: "" },
  { id: 12, title: "Luxury Sunglasses", price: "$159", image: "" },
  { id: 13, title: "Office Chair", price: "$220", image: "" },
  { id: 14, title: "Bluetooth Speaker", price: "$49", image: "" },
  { id: 15, title: "Stylish Mug", price: "$19", image: "" },
  { id: 16, title: "Cotton Shorts", price: "$29", image: "" },
  { id: 17, title: "Modern Clock", price: "$39", image: "" },
  { id: 18, title: "Gaming Keyboard", price: "$79", image: "" },
  { id: 19, title: "Perfume Elite", price: "$99", image: "" },
  { id: 20, title: "Leather Belt", price: "$25", image: "" },
];

const CART_KEY = "vrn_cart_v1";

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
    window.dispatchEvent(new CustomEvent("cart_change", { detail: { cart } }));
    return cart;
  } catch (err) {
    console.error("addToCartLS error:", err);
    return null;
  }
}

export default function NewArrivals({ products = SAMPLE_NEW_ARRIVALS }) {
  const handleAdd = (product) => {
    const result = addToCartLS(product);
    if (result) {
      toast.success(`${product.title} added to cart`);
    } else {
      toast.error("Could not add to cart");
    }
  };

  return (
    <Wrapper>
      <h2 className="heading">New Arrivals</h2>
      <div className="grid">
        {products.length > 0 ? (
          products.map((p) => (
            <Card
              key={p.id}
              product={p}
              onAdd={() => handleAdd(p)}
            />
          ))
        ) : (
          <p className="empty">No new arrivals available.</p>
        )}
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;

  .heading {
    font-size: 1.7rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.5rem;
  }

  .empty {
    font-size: 1rem;
    color: #777;
  }
`;