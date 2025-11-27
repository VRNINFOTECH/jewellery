// src/components/GiftingEdit.jsx
import React from "react";

/**
 * GiftingEdit.jsx
 *
 * - Four-card layout (centered) matching the screenshot
 * - Decorative SVG ring/chain overlays placed differently per card
 * - Uses your uploaded image path as the card artwork:
 *   /mnt/data/b9a6f23a-0564-4cc4-afea-79a8fd12ef0b.png
 *
 * Tailwind CSS is used for styling.
 */

const IMAGE_URL = "https://palmonas.com/cdn/shop/files/gifts_for_wife_ee361fb8-d165-4c65-a2ca-b09d51e37f98.png?v=1752846137&width=600";

const cards = [
  { id: "sister", title: "Gifts for", subtitle: "SISTER", img: IMAGE_URL },
  { id: "brother", title: "Gifts for", subtitle: "BROTHER", img: IMAGE_URL },
  { id: "mom", title: "Gifts for", subtitle: "MOM", img: IMAGE_URL },
  { id: "father", title: "Gifts for", subtitle: "FATHER", img: IMAGE_URL },
];

export default function GiftingEdit() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-xl md:text-2xl font-medium mb-8">THE GIFTING EDIT</h2>

        {/* cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-end">
          {cards.map((c, i) => (
            <Card key={c.id} card={c} index={i} />
          ))}
        </div>

        {/* dots & center up button */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="w-3 h-3 rounded-full bg-gray-300" aria-hidden />
          <button className="w-3 h-3 rounded-full bg-black" aria-hidden />
        </div>

        <div className="flex justify-center mt-6">
          <button
            aria-label="Center"
            className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center"
            // no-op, style only (in original screenshot it's decorative)
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 16V8" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 12l4-4 4 4" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* small helper styles for ring/chain shadows */}
      <style>{`
        .ring-shadow { filter: drop-shadow(0 18px 30px rgba(2,6,23,0.18)); }
      `}</style>
    </section>
  );
}

/* Card component - shows the card art and overlay decoration */
function Card({ card, index }) {
  // decorations are positioned differently per index to match screenshot look
  const decoProps = [
    // 0: left descending ring
    {
      svg: ringSvg(),
      style: {
        position: "absolute",
        left: "-8%",
        bottom: "4%",
        width: "72%",
        transform: "rotate(-18deg)",
      },
    },
    // 1: chain around top
    {
      svg: chainSvg(),
      style: {
        position: "absolute",
        left: "8%",
        top: "6%",
        width: "84%",
        transform: "translateY(-8%) rotate(0deg)",
      },
    },
    // 2: nail/bracelet diagonal
    {
      svg: nailSvg(),
      style: {
        position: "absolute",
        right: "-6%",
        bottom: "6%",
        width: "68%",
        transform: "rotate(14deg)",
      },
    },
    // 3: chain right side
    {
      svg: chainSvg(),
      style: {
        position: "absolute",
        right: "-6%",
        top: "4%",
        width: "78%",
        transform: "translateY(-2%) rotate(6deg)",
      },
    },
  ];

  const deco = decoProps[index % decoProps.length];

  return (
    <div className="relative">
      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white">
        {/* Card image */}
        <img
          src={card.img}
          alt={card.subtitle}
          className="w-full h-[420px] object-cover"
          loading="lazy"
        />

        {/* Decorative overlay positioned */}
        <div
          className="pointer-events-none ring-shadow"
          style={deco.style}
          dangerouslySetInnerHTML={{ __html: deco.svg }}
        />

        {/* bottom label overlay (inside card, similar to screenshot) */}
        <div className="absolute left-4 bottom-6">
          <div className="text-sm text-gray-600 tracking-wide">{card.title}</div>
          <div className="text-2xl md:text-3xl font-serif tracking-wider">{card.subtitle}</div>
        </div>
      </div>
    </div>
  );
}

/* SVG helpers - simple stylized ring/chain/nail shapes.
   These are lightweight vector shapes to mimic the decorative jewellery overlays.
   You can replace these with real PNG/SVG product images for closer match.
*/

function ringSvg() {
  return `
  <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f8e7d0"/>
        <stop offset="1" stop-color="#c89a4a"/>
      </linearGradient>
      <filter id="s" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="18" stdDeviation="30" flood-color="#000" flood-opacity="0.15"/>
      </filter>
    </defs>
    <g filter="url(#s)">
      <path d="M80 320 C220 140, 420 140, 580 320 C740 500, 920 520, 980 420 L920 360 C880 420, 740 420, 620 300 C500 180, 320 240, 160 360 Z"
        fill="url(#g1)" stroke="#f7ead5" stroke-width="8" />
      <path d="M260 360 C340 300, 460 300, 620 360" stroke="#fff7e9" stroke-width="6" opacity="0.85" fill="none"/>
    </g>
  </svg>`;
}

function chainSvg() {
  return `
  <svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="g2" x1="0" x2="1">
        <stop offset="0" stop-color="#e6c88a" />
        <stop offset="1" stop-color="#b6863b" />
      </linearGradient>
      <filter id="csha" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="8" stdDeviation="20" flood-color="#000" flood-opacity="0.12"/>
      </filter>
    </defs>
    <g filter="url(#csha)">
      <path d="M50 250 C120 200, 200 200, 270 250 S420 320, 520 260 S700 160, 880 200"
            stroke="url(#g2)" stroke-width="36" stroke-linecap="round" fill="none" />
      <path d="M80 230 C150 190, 220 190, 290 230" stroke="#fff" stroke-width="6" opacity="0.35" fill="none"/>
    </g>
  </svg>`;
}

function nailSvg() {
  return `
  <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="g3" x1="0" x2="1">
        <stop offset="0" stop-color="#f9eacb"/>
        <stop offset="1" stop-color="#c69a43"/>
      </linearGradient>
      <filter id="f" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#000" flood-opacity="0.14"/>
      </filter>
    </defs>
    <g filter="url(#f)">
      <rect x="60" y="220" rx="60" ry="60" width="720" height="140" fill="url(#g3)" stroke="#f7e7d1" stroke-width="6" transform="rotate(-12 420 290)"/>
      <rect x="120" y="240" width="420" height="50" rx="22" fill="#fff9ed" opacity="0.25" transform="rotate(-12 330 265)"/>
      <circle cx="340" cy="340" r="18" fill="#fff"/>
    </g>
  </svg>`;
}
