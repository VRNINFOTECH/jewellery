// src/components/CategoryStrip.jsx
import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    label: "NECKLACES",
    href: "/collections/necklaces",
    img: "https://palmonas.com/cdn/shop/files/Necklace_3_bdb451b0-0be3-4bca-9ecf-b55a20368585.jpg?v=1752843547&width=400"
  },
  {
    label: "RINGS",
    href: "/collections/rings",
    img: "https://palmonas.com/cdn/shop/files/Rings_3_6533ac4a-449a-4f35-9113-3d645faefd95.jpg?v=1752842986&width=400"
  },
  {
    label: "EARRINGS",
    href: "/collections/earrings",
    img: "https://palmonas.com/cdn/shop/files/Earrings_3_ed9e9033-a5ea-4078-8512-ceb38610d296.jpg?v=1752843048&width=400"
  },
  {
    label: "BRACELETS",
    href: "/collections/bracelets",
    img: "https://palmonas.com/cdn/shop/files/Bracelet_3_64b139c4-f244-4927-b3e8-83ac24b5a2ce.jpg?v=1752843140&width=400"
  },
  {
    label: "MENS",
    href: "/collections/mens",
    img: "https://palmonas.com/cdn/shop/files/mens_3_f2f42c97-8aa0-41da-84ac-28d39b9ddcd8.jpg?v=1752843183&width=400"
  },
  {
    label: "MANGALSUTRA",
    href: "/collections/mangalsutra",
    img: "https://palmonas.com/cdn/shop/files/mangalsutra_3_9fb1859f-1120-48c6-8cfc-e3094f894274.jpg?v=1752843325&width=400"
  }
];

export default function CategoryStrip() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* TITLE */}
        <h2 className="text-center text-xl md:text-2xl font-medium tracking-wide mb-8">
          EVERYDAY DEMIFINE JEWELLERY
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => (
            <CategoryCard key={index} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ cat }) {
  return (
    <div className="group">
      {/* IMAGE BOX */}
      <Link
        to={cat.href}
        className="block w-full h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden border border-gray-300 bg-white"
      >
        <img
          src={cat.img}
          alt={cat.label}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      {/* LABEL */}
      <div className="mt-3 pl-1">
        <div className="text-xs md:text-sm font-medium tracking-wide text-gray-900">
          {cat.label}
        </div>
        <div className="mt-1 w-10 h-[2px] bg-black"></div>
      </div>
    </div>
  );
}
