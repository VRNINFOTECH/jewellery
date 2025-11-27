// src/components/Carousel3DWide.jsx
import React, { useEffect, useRef, useState } from "react";

const IMAGES = [
  "/mnt/data/f9cd09ba-46be-417f-933f-e6d9e1cb60a3.png",
  "https://palmonas.com/cdn/shop/files/Necklace_3_bdb451b0-0be3-4bca-9ecf-b55a20368585.jpg?v=1752843547&width=1400",
  "https://palmonas.com/cdn/shop/files/Bracelet_3_64b139c4-f244-4927-b3e8-83ac24b5a2ce.jpg?v=1752843140&width=1400",
  "https://palmonas.com/cdn/shop/files/Earrings_3_ed9e9033-a5ea-4078-8512-ceb38610d296.jpg?v=1752843048&width=1400",
];

const AUTOPLAY_MS = 4500;

export default function Carousel3DWide() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(1200);

  useEffect(() => {
    const update = () => {
      setContainerWidth(containerRef.current?.clientWidth || window.innerWidth);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // autoplay
  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [isPaused]);

  const prev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  const next = () => setIndex((i) => (i + 1) % IMAGES.length);

  // circular relative position
  const total = IMAGES.length;
  const getPos = (i) => {
    let pos = i - index;
    if (pos > total / 2) pos -= total;
    if (pos < -total / 2) pos += total;
    return pos;
  };

  // layout formula
  const centerWidth = containerWidth < 640 ? 0.72 : containerWidth < 1024 ? 0.48 : 0.38;
  const centerPx = Math.round(containerWidth * centerWidth);

  const sideScale = 0.90;
  const sidePx = Math.round(centerPx * sideScale);

  const OFFSET = centerPx; // NO GAP

  const zForPos = (pos) => 100 - Math.abs(pos) * 12;

  return (
    <section className="w-full overflow-x-hidden py-12"> {/* FIXED */}
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-center text-lg md:text-2xl font-medium mb-8">FOR EVERY YOU</h3>

        <div
          ref={containerRef}
          className="relative w-full overflow-x-hidden"  // FIXED
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="relative mx-auto overflow-visible"
            style={{
              perspective: 1600,
              height: containerWidth < 640 ? "52vh" : "70vh",
            }}
          >
            {IMAGES.map((src, i) => {
              const pos = getPos(i);
              const abs = Math.abs(pos);
              const isCenter = pos === 0;

              const offset = pos * OFFSET;

              const widthPx = isCenter ? centerPx : sidePx;
              const scale = isCenter ? 1 : sideScale;
              const rotateY = pos * -18;
              const translateZ = -abs * 140;
              const opacity = abs > 3 ? 0 : Math.max(0.35, 1 - abs * 0.28);

              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: `${widthPx}px`,
                    height: "88%",
                    zIndex: zForPos(pos),
                    opacity,
                    cursor: isCenter ? "default" : "pointer",
                    transform: `
                      translateX(calc(-50% + ${offset}px))
                      translateY(-50%)
                      translateZ(${translateZ}px)
                      rotateY(${rotateY}deg)
                      scale(${scale})
                    `,
                    transition: "transform 700ms cubic-bezier(.2,.9,.2,1), opacity 500ms",
                  }}
                  onClick={() => !isCenter && setIndex(i)}
                >
                  <div className="w-full h-full overflow-hidden rounded-xl shadow-2xl bg-white border border-white/10">
                    <img src={src} className="w-full h-full object-cover" draggable={false} />
                  </div>
                </div>
              );
            })}

            {/* ARROWS */}
            <button
              onClick={prev}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow z-40 flex items-center justify-center"
            >
              ‹
            </button>

            <button
              onClick={next}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow z-40 flex items-center justify-center"
            >
              ›
            </button>
          </div>

          {/* DOTS */}
          <div className="mt-8 flex justify-center gap-3">
            {IMAGES.map((_, i) => (
              <button
                key={i}
                className={`w-3 h-3 rounded-full ${i === index ? "bg-black" : "bg-gray-300"}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .shadow-2xl { 
          box-shadow: 0 30px 60px rgba(2,6,23,0.22);
        }
      `}</style>
    </section>
  );
}
