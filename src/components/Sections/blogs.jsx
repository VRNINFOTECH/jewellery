// src/components/BlogSection.jsx
import React from "react";

/**
 * BlogSection.jsx
 *
 * Responsive 3-column blog preview section that matches the screenshot:
 * - Section title centered
 * - 3 cards in a row (stack on mobile)
 * - Each card: large image, circular date badge top-right of image, title, excerpt, thin divider
 * - Uses Tailwind CSS utilities
 *
 * NOTE: I used one local uploaded image path from your session for the first card:
 * "/mnt/data/2f9ab93f-b25a-48d5-a55d-62292e07a65d.png"
 *
 * Replace images or text as needed.
 */

const POSTS = [
  {
    id: 1,
    date: { day: 11, month: "NOV" },
    image: "https://palmonas.com/cdn/shop/articles/Men_s_Day_Sq_92828b05-f210-4a80-bc8f-f1bbadaf78e9.jpg?v=1763449079&width=600", // local uploaded image
    title: "For the Men Who Show Up Every Day, Here’s Something For Them",
    excerpt:
      "For the Men Who Show Up Every Day. Here’s Something For Them. International Men’s Day doesn’t usually...",
    href: "#",
  },
  {
    id: 2,
    date: { day: 28, month: "OCT" },
    image:
      "https://palmonas.com/cdn/shop/articles/Custom_Sq_f26e6fbe-e5da-44e7-85ee-6bfd2e8925a6.jpg?v=1761725148&width=600",
    title: "Personalised Jewellery by Palmonas",
    excerpt:
      "Jewellery is not just a piece of metal, it holds feelings, emotions and moments that last forever. From gol...",
    href: "#",
  },
  {
    id: 3,
    date: { day: 25, month: "OCT" },
    image:
      "https://palmonas.com/cdn/shop/articles/Sippin_lemonade_Sq.jpg?v=1761829220&width=600",
    title: "Your Ultimate Picnic-Core Jewellery Edit",
    excerpt:
      "Picnics are the perfect slow down moment - the vibe, the games, the snacks, the people around you - all of ...",
    href: "#",
  },
];

export default function BlogSection() {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section title */}
        <h3 className="text-center text-lg md:text-2xl font-medium mb-8">BLOGS</h3>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <article key={post.id} className="group">
              <div className="relative overflow-hidden rounded-sm border border-transparent hover:border-gray-100">
                {/* Image */}
                <div className="w-full h-[340px] md:h-[360px] lg:h-[380px] bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    draggable="false"
                  />
                </div>

                {/* Date badge */}
                <div className="absolute top-4 right-4">
                  <div className="w-14 h-14 rounded-full bg-white flex flex-col items-center justify-center text-center shadow">
                    <div className="text-sm font-semibold leading-none">{post.date.day}</div>
                    <div className="text-[10px] tracking-widest text-gray-500">{post.date.month}</div>
                  </div>
                </div>
              </div>

              {/* Title & excerpt */}
              <div className="mt-4">
                <a href={post.href} className="text-lg md:text-base font-medium text-gray-900 hover:text-gray-800">
                  {post.title}
                </a>

                <p className="mt-3 text-sm text-gray-500">{post.excerpt}</p>
              </div>

              {/* divider */}
              <div className="mt-6 border-t border-gray-200" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
