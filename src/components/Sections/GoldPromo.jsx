// src/components/GoldPromo.jsx
import React from "react";

/**
 * Updated with your new image:
 * https://palmonas.com/cdn/shop/files/9kt_web_ban_5.webp?crop=center&height=794&v=1759490695&width=2000
 */

export default function GoldPromo() {
  const heroSrc =
    "https://palmonas.com/cdn/shop/files/9kt_web_ban_5.webp?crop=center&height=794&v=1759490695&width=2000";

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="relative flex flex-col md:flex-row items-stretch">
          {/* Left: image area */}
          <div className="w-full md:w-1/2 h-[56vh] md:h-[74vh] lg:h-[78vh] overflow-hidden">
            <img
              src={heroSrc}
              alt="9KT Gold collection"
              className="w-full h-full object-cover object-left transition-transform duration-1200 ease-in-out transform-gpu hover:scale-[1.01]"
              loading="eager"
            />
          </div>

          {/* Right: copy area */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24 text-right text-white relative z-10">
              <div className="hidden md:block mb-6">
                <div className="flex items-center justify-end gap-4">
                  <div className="h-[1px] bg-white/40 w-24"></div>
                  <div className="text-sm tracking-wide uppercase">Introducing</div>
                  <div className="h-[1px] bg-white/40 w-24"></div>
                </div>
              </div>

              <h2 className="font-serif text-[56px] md:text-[72px] lg:text-[88px] leading-none tracking-tight text-white drop-shadow-sm">
                9KT GOLD
              </h2>

              <div className="mt-4">
                <div className="text-sm md:text-base text-white/80 uppercase tracking-wide">
                  BIS HALLMARKED
                </div>
              </div>

              <div className="mt-8">
                <p className="text-base md:text-lg text-white/90">
                  FLAT <span className="font-semibold">10% OFF</span> on 9Kt Real Gold
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <a
                  href="/collections/9kt-gold"
                  className="inline-block bg-white text-black px-6 py-3 rounded-md font-medium shadow-sm hover:shadow-md transition"
                >
                  Shop 9KT
                </a>
              </div>
            </div>
          </div>

          {/* Subtle gradient overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.0) 0%, rgba(22,6,6,0.6) 55%, rgba(28,10,10,0.85) 100%)",
            }}
          />
        </div>
      </div>

      <style>{`
        .font-serif { font-family: 'Playfair Display', Georgia, 'Times New Roman', serif; }

        .max-w-[1400px] > .relative > .flex > .w-full.md\\:w-1\\/2 > .px-6 {
          animation: copyFade 900ms ease forwards;
        }
        @keyframes copyFade {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .object-left {
          transform-origin: left center;
          will-change: transform;
          animation: imgFloat 10s ease-in-out infinite;
        }
        @keyframes imgFloat {
          0% { transform: translateX(0px) scale(1); }
          50% { transform: translateX(-8px) scale(1.01); }
          100% { transform: translateX(0px) scale(1); }
        }
      `}</style>
    </section>
  );
}
