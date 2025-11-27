// src/pages/9KTFineGold.jsx
import React, { useState } from "react";
import Card from "../components/UI/addcart"; // your provided Card component
import { FiHeart } from "react-icons/fi";

/**
 * 9KT Fine Gold collection page (uses your Card UI)
 *
 * Notes:
 * - Card expects product object with at least { id, title, price, image }
 * - We use the fallback image already present in addcart.jsx for sample products.
 *   Path: /mnt/data/45ad2e04-7a58-4d55-8d69-f28c92404576.png
 */

const categories = [
  { name: "BRACELETS", image: "" },
  { name: "EARRINGS", image: "" },
  { name: "RINGS", image: "" },
  { name: "NECKLACE", image: "" },
  { name: "PENDANTS", image: "" },
  { name: "MANGALSUTRA", image: "" },
];

// sample products (uses fallback image from addcart.jsx)
const PRODUCTS = [
  {
    id: "g1",
    title: "9KT Gold Round Pendant",
    price: "₹5,999",
    image: "",
  },
  {
    id: "g2",
    title: "9KT Shine Crystal Pendant",
    price: "₹6,499",
    image: "",
  },
  {
    id: "g3",
    title: "9KT Mini Sun Pendant",
    price: "₹4,999",
    image: "",
  },
  {
    id: "g4",
    title: "9KT Solitaire Pendant",
    price: "₹7,499",
    image: "",
  },
  {
    id: "g5",
    title: "9KT Classic Drop Pendant",
    price: "₹5,299",
    image: "",
  },
  {
    id: "g6",
    title: "9KT Floral Pendant",
    price: "₹6,899",
    image: "",
  },
];

export default function NineKTFineGold() {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Optional: handleAdd is forwarded to Card if you want custom behavior.
  // For now we let Card handle add-to-cart (it writes to localStorage if onAdd not provided).
  const handleAdd = (product) => {
    // If you want to override Card's behavior, pass this to <Card onAdd={handleAdd} />
    // Example: show toast + open cart drawer etc.
    console.log("Added", product);
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8">
      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {categories.map((cat) => (
          <div key={cat.name} className="relative group cursor-pointer rounded overflow-hidden">
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute bottom-3 left-3 text-white font-semibold text-sm tracking-widest">{cat.name}</div>
          </div>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="relative">
            {/* Wishlist heart - absolute top-right */}
            <button
              onClick={() => toggleWishlist(p.id)}
              aria-label="Wishlist"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white shadow"
            >
              <FiHeart size={18} color={wishlist.includes(p.id) ? "red" : "black"} />
            </button>

            {/* Use your Card component. Pass onAdd if you want custom handling. */}
            <Card product={p} /* onAdd={handleAdd} */ />
          </div>
        ))}
      </div>

      {/* Sort / filter area (simple placeholder) */}
      <div className="flex justify-end mt-10 text-gray-600 text-sm">
        <span className="cursor-pointer">Sort ↕</span>
      </div>
    </div>
  );
}
