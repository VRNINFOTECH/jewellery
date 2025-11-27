import React from "react";
import styled from "styled-components";
import toast from "react-hot-toast";
import Card from "../components/UI/addcart"; // Card with new UI

// ---------------- Fine Silver Products (using your fallback image) ----------------
const PLACEHOLDER = "";

const SAMPLE_FINE_SILVER = [
  { id: "fs1", title: "Sterling Silver Solitaire Ring", price: "₹2,499", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs2", title: "Fine Silver Hoop Earrings", price: "₹1,799", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs3", title: "Silver Pendant Necklace", price: "₹2,999", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs4", title: "Oxidized Silver Cuff", price: "₹1,299", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs5", title: "Silver Anklet - Delicate", price: "₹999", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs6", title: "Filigree Silver Bracelet", price: "₹3,499", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs7", title: "Minimal Silver Band", price: "₹899", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs8", title: "Silver Locket - Vintage", price: "₹2,199", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs9", title: "Hammered Silver Ring", price: "₹1,399", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs10", title: "Silver Tassel Earrings", price: "₹1,599", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs11", title: "Statement Silver Collar", price: "₹4,999", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs12", title: "Silver Charm Bracelet", price: "₹1,199", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs13", title: "Pearl & Silver Pendant", price: "₹2,799", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs14", title: "Silver Men's Band", price: "₹1,899", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs15", title: "Silver Toe Ring (Adjustable)", price: "₹349", image: PLACEHOLDER, metal: "92.5% Ag" },
  { id: "fs16", title: "Intricate Silver Earrings", price: "₹2,299", image: PLACEHOLDER, metal: "92.5% Ag" },
];

export default function FineSilver({ products = SAMPLE_FINE_SILVER }) {
  const handleAdd = (product) => {
    toast.success(`${product.title} added to cart`);
  };

  return (
    <Wrapper>
      {/* HEADER */}
      <div className="header">
        <div>
          <h2 className="heading">Fine Silver Collection</h2>
          <p className="sub">Sterling Silver (92.5% Ag) — Pure handcrafted beauty</p>
        </div>

        <button
          className="view-all"
          onClick={() => (window.location.href = "/collections/fine-silver")}
        >
          View collection
        </button>
      </div>

      {/* GRID */}
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card-wrap">
            {/* Your updated Card component */}
            <Card product={p} onAdd={() => handleAdd(p)} />

            {/* Metal Tag */}
            <div className="meta">
              <span className="metal">{p.metal}</span>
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

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.2rem;
  }

  .heading {
    font-size: 1.7rem;
    font-weight: 700;
  }

  .sub {
    color: #666;
    font-size: 0.95rem;
    margin-top: 0.25rem;
  }

  .view-all {
    background: transparent;
    border: 1px solid #ddd;
    padding: 0.45rem 0.85rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.25rem;
  }

  .card-wrap {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .metal {
    font-size: 0.8rem;
    color: #555;
    background: #f7f7f7;
    padding: 0.25rem 0.5rem;
    border-radius: 6px;
    width: fit-content;
  }
`;
