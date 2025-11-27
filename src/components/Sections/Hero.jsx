// src/components/HeroSection.jsx
import React, { useEffect, useRef } from "react";

const HeroSection = () => {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const images = Array.from(track.children);

    // Clone images for infinite scroll loop
    images.forEach((img) => {
      const clone = img.cloneNode(true);
      track.appendChild(clone);
    });
  }, []);

  // Your 3 Images
  const IMAGES = [
    "https://palmonas.com/cdn/shop/files/BFS_Web_Banner_e34a04b4-44b3-4f64-860c-8f627e565fa3.webp?crop=center&height=794&v=1763449841&width=2000",
    "https://palmonas.com/cdn/shop/files/B1G1_red_look_web_ban.jpg?crop=center&height=794&v=1755587291&width=2000",
    "https://palmonas.com/cdn/shop/files/shrd-sign.coll_web_ban_1_4e88492e-18b8-4264-813c-675863fa3a91.webp?crop=center&height=794&v=1762847396&width=2000"
  ];

  return (
    <>
      {/* Animation */}
      <style>
        {`
          @keyframes slide {
            0% { transform: translateX(0); }
            100% { transform: translateX(-300%); } /* 3 images */
          }
        `}
      </style>

      <section className="relative w-full h-[90vh] overflow-hidden">
        {/* Infinite Carousel */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            ref={trackRef}
            className="flex whitespace-nowrap"
            style={{ animation: "slide 24s linear infinite" }}
          >
            {/* Render original images */}
            {IMAGES.map((src, i) => (
              <img
                key={i}
                src={src}
                className="w-screen h-[90vh] object-cover"
                alt={`hero-${i}`}
                draggable="false"
              />
            ))}
          </div>
        </div>

       
      </section>
    </>
  );
};

export default HeroSection;
