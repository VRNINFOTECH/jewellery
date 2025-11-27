// src/components/GiftPromo.jsx
import React, { useEffect, useRef, useState } from "react";

/**
 * GiftPromo
 * - Full-width promo section using the uploaded image path below:
 *   /mnt/data/07e86b81-b09c-446e-ab88-abd30bf40ced.png
 *
 * Note: For production, copy the file into public/images and update 'heroSrc' accordingly.
 */

export default function GiftPromo({
  heroSrc = "https://imgs.search.brave.com/8hSUXltdkEsxTXBHOjO7s59TQoZr6e789y3RbKbbsB8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/emFpc2hhLmNvLmlu/L2Nkbi9zaG9wL2Zp/bGVzL0dCMDVfM18z/NGNlNjA3ZC1iZjBk/LTQ0ZGMtYjljZC03/OWE4MDg0MzI3OWEu/cG5nP3Y9MTc1NDM5/Njg1MCZ3aWR0aD00/MTY",
  autoplayMs = 6000,
}) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(null);
  const lastTickRef = useRef(Date.now());

  // progress loop
  useEffect(() => {
    if (!playing) return;
    setProgress(0);
    lastTickRef.current = Date.now();
    progressRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, autoplayMs]);

  // tick function updates progress smoothly
  const tick = () => {
    const now = Date.now();
    const elapsed = now - lastTickRef.current;
    lastTickRef.current = now;

    setProgress((p) => {
      const next = p + (elapsed / autoplayMs) * 100;
      if (next >= 100) {
        // reset and continue
        return 0;
      }
      return next;
    });

    progressRef.current = requestAnimationFrame(tick);
  };

  // toggle play/pause
  const toggle = () => {
    setPlaying((v) => !v);
    setProgress((v) => (playing ? v : 0)); // reset when resuming
  };

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* content wrapper */}
      <div className="max-w-[1400px] mx-auto">
        <div className="relative flex flex-col md:flex-row items-stretch">

          {/* left: full image */}
          <div className="w-full md:w-1/2 h-[52vh] md:h-[62vh] lg:h-[72vh] overflow-hidden">
            <img
              src={heroSrc}
              alt="Gift Hampers"
              className="w-full h-full object-cover object-left"
              loading="eager"
            />

            {/* decorative bokeh overlay */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="w-full h-full bg-gradient-to-r from-transparent to-black/35"></div>
            </div>
          </div>

          {/* right: promo text */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <div className="px-6 md:px-12 lg:px-20 py-12 md:py-24 text-right text-[#f5e6d8]">
              <h3 className="text-2xl md:text-3xl lg:text-4xl tracking-wide mb-6 text-black/80">GIFTING SPECIAL</h3>

              <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-none mb-6" style={{ color: "#f4d9b8" }}>
                GIFT HAMPERS
              </h2>

              <div className="mb-6">
                <div className="text-xl md:text-2xl tracking-wide" style={{ color: "#f4d9b8" }}>
                  UP TO <span className="font-semibold">60% OFF</span>
                </div>
              </div>

              <a
                href="/collections/gifting"
                className="inline-block mt-2 text-base md:text-lg border-b border-[#f4d9b8] pb-1"
                style={{ color: "#f4d9b8" }}
              >
                SHOP NOW
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* bottom progress bar full-width within the max container */}
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="relative mt-4">
          <div className="h-[3px] bg-white/40 rounded-full w-full"></div>
          <div
            className="absolute top-0 left-0 h-[3px] bg-white rounded-full"
            style={{ width: `${progress}%`, transition: playing ? "width 120ms linear" : "none" }}
            aria-hidden
          />
        </div>
      </div>

      {/* Play/Pause circular button (bottom-right corner of the max container) */}
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="relative">
          <button
            onClick={toggle}
            aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            className="absolute right-4 -mt-10 md:-mt-16 bottom-0 transform translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border shadow flex items-center justify-center"
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="5" width="4" height="14" fill="#111" rx="1" />
                <rect x="14" y="5" width="4" height="14" fill="#111" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M6 4l14 8-14 8V4z" fill="#111" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* small styles */}
      <style>{`
        .font-serif { font-family: 'Playfair Display', Georgia, serif; }
      `}</style>
    </section>
  );
}
