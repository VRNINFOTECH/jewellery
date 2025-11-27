// src/components/Testimonials.jsx
import React, { useState } from "react";

/**
 * Testimonials.jsx
 *
 * - 3-column testimonial carousel
 * - circular / infinite next/prev navigation
 * - uses local uploaded image path as the product thumbnail:
 *   /mnt/data/4e5e41f5-be2a-49e6-a226-c1c8a5b6d3c5.png
 *
 * Tailwind CSS utilities are used for styling.
 */

const THUMB = "https://palmonas.com/cdn/shop/files/ER253_1_0040.jpg?v=1750244118&width=900";

const TESTIMONIALS = [
  {
    name: "Amila M.",
    stars: 5,
    quote:
      "They are soooo pretty. I always wished to have such earrings in real gold, but gold is sooo expensive now. So i am glad i stumbled into Palmonas. Thank you and keep up the awesome work. Love and God bless you all.",
    product: { title: "Golden Love Hoops", href: "#" , img: THUMB},
  },
  {
    name: "Yash K.",
    stars: 5,
    quote:
      "My experience was amazing after purchasing this product. I was eagerly waiting to buy this. Price and quality is amazing you can buy it. It's give a tough competition to gold products.",
    product: { title: "Small Heart Hoop Earrings", href: "#" , img: THUMB },
  },
  {
    name: "Deepali B.",
    stars: 5,
    quote:
      "Its the exact product shown in the image. Great for styling in different occasion and everyday use too.",
    product: { title: "Chevron Ring", href: "#" , img: THUMB },
  },
  // add more testimonial objects here if you want the carousel to rotate through more items
  {
    name: "Riya S.",
    stars: 5,
    quote:
      "Beautiful pieces and fast delivery. The finish and shine are impressive — excellent value for money.",
    product: { title: "Dainty Heart Necklace", href: "#" , img: THUMB },
  },
];

export default function Testimonials() {
  // start index points at the first testimonial shown on the left
  const [start, setStart] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = () => {
    setStart((s) => (s - 1 + total) % total);
  };

  const next = () => {
    setStart((s) => (s + 1) % total);
  };

  // helper to pick testimonial by offset (wrap-around)
  const pick = (offset) => TESTIMONIALS[(start + offset) % total];

  // small star icon element
  const StarRow = ({ count = 5 }) => (
    <div className="flex items-center justify-center gap-1 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700">
          <path d="M12 .587l3.668 7.431L23 9.748l-5.5 5.356L18.335 24 12 19.897 5.665 24l1.835-8.896L1 9.748l7.332-1.73z" />
        </svg>
      ))}
    </div>
  );

  return (
    <section className="w-full bg-white py-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <h3 className="text-center text-2xl md:text-3xl font-medium mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif, serif" }}>
          Trusted by our community
        </h3>

        {/* Main layout */}
        <div className="relative flex items-center">
          {/* Left arrow */}
          <button
            onClick={prev}
            aria-label="Previous testimonials"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-black text-white mr-6 focus:outline-none"
            style={{ flex: "0 0 auto" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 6L9 12l6 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
            {[0, 1, 2].map((col) => {
              const t = pick(col);
              return (
                <article key={col} className="text-center px-6">
                  <StarRow count={t.stars} />

                  <div className="text-sm font-medium text-gray-700 mb-2">{t.name}</div>

                  <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 max-w-prose mx-auto">
                    {t.quote}
                  </p>

                  {/* product mini-card */}
                  <div className="mx-auto mt-2">
                    <a
                      href={t.product.href}
                      className="inline-flex items-center gap-4 bg-gray-100 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition no-underline"
                    >
                      <div className="w-14 h-14 bg-white rounded-md overflow-hidden flex-shrink-0 border border-gray-200">
                        <img src={t.product.img} alt={t.product.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-sm text-black underline">{t.product.title}</div>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right arrow */}
          <button
            onClick={next}
            aria-label="Next testimonials"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-black text-white ml-6 focus:outline-none"
            style={{ flex: "0 0 auto" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* View all reviews button centered */}
        <div className="mt-10 flex justify-center">
          <a
            href="/reviews"
            className="px-8 py-3 border border-black text-sm tracking-wide hover:bg-black hover:text-white transition"
          >
            VIEW ALL REVIEWS
          </a>
        </div>

        {/* mobile nav (small arrows visible on mobile) */}
        <div className="mt-6 flex items-center justify-center gap-4 md:hidden">
          <button
            onClick={prev}
            aria-label="Previous testimonials"
            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Next testimonials"
            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
