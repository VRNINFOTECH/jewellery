import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// ---------------- Sample slides (replace with props or API) ----------------
const DEFAULT_SLIDES = [
  { id: "h1", title: "Spring Collection 2025", subtitle: "Lightweight, stylish essentials", cta: "/collections/new", image: "https://imgs.search.brave.com/uTqDx_nLpU3V9IMysPXkcTvNojHs5pI5z7Kpi9OeCbY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1wc2Qv/YmlnLXNhbGUtYmFu/bmVyLXRlbXBsYXRl/LXByb21vdGlvbl81/MDE5MTYtMTc2Lmpw/Zz9zZW10PWFpc19o/eWJyaWQmdz03NDAm/cT04MA" },
  { id: "h2", title: "Up to 40% off", subtitle: "Selected bestsellers", cta: "/collections/sale", image: "https://imgs.search.brave.com/ZWgPh3DgcTWHAmRx9SSbG-MpaUsFRyjyq12wW8q3wCc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/ZHJpYmJibGUuY29t/L3VzZXJ1cGxvYWQv/MzQwNTI2NzUvZmls/ZS9vcmlnaW5hbC04/NGFlODI1YjI3MTEx/ODgyOGFhY2EwMzYy/NTcxNDVkOS5qcGc_/Zm9ybWF0PXdlYnAm/cmVzaXplPTQwMHgz/MDAmdmVydGljYWw9/Y2VudGVy" },
  { id: "h3", title: "Free delivery on orders ₹2000+", subtitle: "Fast & reliable shipping", cta: "/shipping", image: "https://imgs.search.brave.com/XsG4-1TbbFUNMOtkmtH8LJPdfyyivg1gahySsY2PW8s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2UwLzNk/L2Y2L2UwM2RmNmYy/OTg3MmZiMGY2YjNh/YTJlMGQwODNmNzQz/LmpwZw" },
];

export default function Hero({ slides = DEFAULT_SLIDES, interval = 5000, height = 'h-[420px]' }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef();

  useEffect(() => {
    autoPlayRef.current = () => {
      setIndex((i) => (i + 1) % slides.length);
    };
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const id = setInterval(() => autoPlayRef.current(), interval);
    return () => clearInterval(id);
  }, [isPaused, interval, slides.length]);

  const goTo = (i) => setIndex(((i % slides.length) + slides.length) % slides.length);
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  return (
    <section
      className={`relative w-full overflow-hidden ${height} md:h-[520px]`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides (absolutely positioned) */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100 z-20' : 'opacity-0 z-0'}`}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />

          {/* Black overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Text content */}
          <div className="absolute left-6 top-1/3 max-w-xl p-6 text-white z-30">
            <h2 className="text-3xl md:text-5xl font-extrabold drop-shadow-md">{s.title}</h2>
            <p className="mt-2 text-sm md:text-lg opacity-90">{s.subtitle}</p>
            {s.cta && (
              <Link to={s.cta} className="inline-block mt-5 px-5 py-2 bg-indigo-500 rounded-md font-semibold shadow-lg hover:bg-indigo-600">Shop now</Link>
            )}
          </div>
        </div>
      ))}

      {/* Left / Right arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-40 bg-white/90 hover:bg-white shadow rounded-full w-10 h-10 flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-40 bg-white/90 hover:bg-white shadow rounded-full w-10 h-10 flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute left-0 right-0 bottom-6 flex justify-center gap-2 z-40">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-3 h-3 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
}
