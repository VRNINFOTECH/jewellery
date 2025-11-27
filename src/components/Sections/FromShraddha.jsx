// src/components/FromShraddha.jsx
import React from "react";

/**
 * FromShraddha.jsx
 *
 * Responsive two-column section:
 * - Left: portrait image (uses uploaded local path from conversation)
 * - Right: heading, quote paragraph and signature
 * - Centered section title above
 *
 * Notes:
 * - This uses Tailwind CSS utility classes. Make sure Tailwind is configured in your project.
 * - The image URL uses the uploaded file path you provided in this conversation:
 *   /mnt/data/2f9ab93f-b25a-48d5-a55d-62292e07a65d.png
 *
 * Drop into src/components and import where needed:
 *   import FromShraddha from "./components/FromShraddha";
 *   ...
 *   <FromShraddha />
 */

export default function FromShraddha() {
  const imgSrc = "/mnt/data/2f9ab93f-b25a-48d5-a55d-62292e07a65d.png";

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top intro paragraph (optional, matches screenshot) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm md:text-base text-gray-700">
            At Palmonas, we create jewellery that’s made to be worn — every day and on the days
            that matter most. It’s premium in quality, thoughtful in design, and priced so it feels
            right. We don’t believe in saving the good stuff for later. Our pieces are made to move
            with you, not sit in a box.
          </p>
          <p className="mt-3 text-sm md:text-base font-semibold text-gray-800">
            Because with Palmonas, the sparkle is always yours to keep.
          </p>
        </div>

        {/* Section title */}
        <h3 className="text-center text-xl md:text-2xl font-medium mb-10">FROM SHRADDHA, FOR YOU</h3>

        {/* Two-column content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left: Image */}
          <div className="flex justify-center md:justify-start">
            <div className="w-full max-w-md lg:max-w-lg">
              <img
                src={imgSrc}
                alt="Shraddha"
                className="w-full h-auto rounded-sm object-cover shadow-md"
                loading="eager"
              />
            </div>
          </div>

          {/* Right: Quote and signature */}
          <div className="flex flex-col items-start justify-center">
            <blockquote className="text-gray-800 text-base md:text-lg leading-relaxed">
              “A lot of us find real gold too expensive — and we don’t want our jewellery locked
              away. At the same time, imitation jewellery fades, breaks, and doesn’t last. So at
              Palmonas, we’re building something in the middle — a new category called Demi-fine :
              18k thick gold plating on premium metals, so everyone can enjoy jewellery that’s
              trendy, lasting, and high on quality.”
            </blockquote>

            {/* signature and optional small note */}
            <div className="mt-8 flex flex-col items-start">
              {/* If you later upload a signature image, replace this text with <img src="/path/to/sign.png" /> */}
              <div className="text-2xl font-handwriting text-gray-900" style={{ fontFamily: "'Great Vibes', cursive" }}>
                Shraddha Kapoor
              </div>

              <div className="mt-2 text-sm text-gray-500">Founder, Palmonas (note: stylized signature)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Small inline styles for the handwriting font fallback */}
      <style>{`
        /* If you want a nicer script, add Google Fonts: Great Vibes or similar in your index.html */
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

        .font-handwriting { font-family: 'Great Vibes', cursive; }
      `}</style>
    </section>
  );
}
