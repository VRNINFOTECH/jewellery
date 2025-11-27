// src/components/VideoSection.jsx
import React from "react";

export default function VideoSection() {
  const youtubeUrl =
    "https://www.youtube.com/embed/kYOP52BUZTI?autoplay=1&mute=1&loop=1&playlist=kYOP52BUZTI&controls=0&rel=0&playsinline=1&modestbranding=1&showinfo=0";

  return (
    <section className="relative w-full bg-black overflow-hidden">
      <div className="relative w-full h-[60vh] md:h-[72vh] lg:h-[86vh] overflow-hidden">

        {/* YOUTUBE VIDEO */}
        <iframe
          src={youtubeUrl}
          title="Promotional Video"
          allow="autoplay; fullscreen"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        ></iframe>

        {/* TEXT OVERLAY */}
        <div className="absolute left-10 bottom-20 md:bottom-28 lg:bottom-36 text-left max-w-lg pointer-events-none">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
            GIFT HAMPERS
          </h2>
          <p className="mt-2 text-sm md:text-lg text-white/90">UP TO 60% OFF</p>
        </div>

        {/* DARK GRADIENT FOR READABILITY */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>
    </section>
  );
}
