// src/pages/DemiFineJewellery.jsx
import React, { useState } from "react";
import Card from "../components/UI/addcart";
import { FiHeart } from "react-icons/fi";

/**
 * DEMI–FINE JEWELLERY PAGE
 * Same UI as your 9KTFineGold page
 * Includes many products + wishlist + category boxes
 */

const categories = [
  { name: "BRACELETS", image: "" },
  { name: "EARRINGS", image: "" },
  { name: "RINGS", image: "" },
  { name: "NECKLACE", image: "" },
  { name: "PENDANTS", image: "" },
  { name: "SETS", image: "" },
];

// MANY PRODUCTS (all use fallback image)
const PRODUCTS = Array.from({ length: 20 }).map((_, i) => ({
  id: "df" + (i + 1),
  title: `Demi-Fine Elegant Pendant ${i + 1}`,
  price: `₹${(3999 + i * 200).toLocaleString()}`,
  image: "/mnt/data/45ad2e04-7a58-4d55-8d69-f28c92404576.png",
}));

export default function DemiFineJewellery() {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8">
      
      {/* Categories section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {categories.map((cat) => (
          <div key={cat.name} className="relative group cursor-pointer rounded overflow-hidden">
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm tracking-widest">
              {cat.name}
            </div>
          </div>
        ))}
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="relative">
            
            {/* Wishlist heart */}
            <button
              onClick={() => toggleWishlist(p.id)}
              aria-label="Wishlist"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white shadow"
            >
              <FiHeart size={18} color={wishlist.includes(p.id) ? "red" : "black"} />
            </button>

            {/* Card UI (same add-to-cart slider button) */}
            <Card product={p} />
          </div>
        ))}
      </div>

      {/* Sort placeholder */}
      <div className="flex justify-end mt-10 text-gray-600 text-sm">
        <span className="cursor-pointer">Sort ↕</span>
      </div>
    </div>
  );
}
