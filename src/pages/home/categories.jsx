import React from "react";
import { Link } from "react-router-dom";

// Sample categories - replace with API data or props
const SAMPLE_CATEGORIES = [
  { id: "c1", title: "Men", image: "https://imgs.search.brave.com/k_xjMMhF0wJ4hYuVU4Fg5FE39l4yjDyMdLo5_grMYTI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzMv/MTE4LzQzOC9zbWFs/bC9kaXZlcnNlLWdy/b3VwLW9mLW1lbi1z/dGFuZGluZy10b2dl/dGhlci1tdWx0aWN1/bHR1cmFsLW1hbGUt/YmVhdXR5LWRpdmVy/c2l0eS1jb25jZXB0/LWFpLWdlbmVyYXRp/dmUtcGhvdG8uSlBH", count: 124 },
  { id: "c2", title: "Women", image: "https://imgs.search.brave.com/GO61_l3FV3q-u-5A5tHZlAMyP83ylJ1V6oqdXo4esiE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE0/ODk3NTYxNy9waG90/by93b21hbi1qdW1w/aW5nLWhpZ2gtYWZ0/ZXItc3VjY2Vzc2Z1/bC1qb2ItaW50ZXJ2/aWV3LmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1wdVdlY0tt/OUFQcHg3UVlKbWpI/RXlTUVZaTTM4d1JE/RVFRdlNaYUNlTDMw/PQ", count: 198 },
  { id: "c3", title: "Accessories", image: "https://imgs.search.brave.com/WHltqTuR1dqlfo0_2Hfeb7e4kHh098vEDThuEm9J7Ao/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9zdHlsaXNoLXdv/bWFuLWFjY2Vzc29y/aWVzLWJyaWdodC1i/YWNrZ3JvdW5kLWNs/b3NlLXVwXzkzNjc1/LTY5ODcxLmpwZz9z/ZW10PWFpc19oeWJy/aWQmdz03NDA", count: 86 },
  { id: "c4", title: "Electronics", image: "https://imgs.search.brave.com/gNPDYpEm69u6Ek9ojdTde8yqqzB9HxoVjFeYy96bk-Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQy/NTYxNjM3My9waG90/by9ibHVldG9vdGgt/aGVhZHBob25lcy13/aXRoLW1pYy1mb3It/bW9iaWxlLXBob25l/cy10YWJsZXRzLWxh/cHRvcHMtdG9wLXZp/ZXctY29weS1hcmVh/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz0zVVh1bUtSNjhK/S3JOOFJqUDNycUlH/dEs1VTk4TlhDUVZl/MlVjSkhpWHRRPQ", count: 64 },
  { id: "c5", title: "Home & Living", image: "https://imgs.search.brave.com/6TmPewr8PYuZi08K7V11JrDi8zsMIpxfx__j9xcbI6Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aG9tZWxpdmluZy5j/by51ay9pbWFnZXMv/bS1ob21lLWxpdmlu/Zy1ob21lLWRlY29y/LmpwZz92PTI", count: 52 },
  { id: "c6", title: "Footwear", image: "https://imgs.search.brave.com/EAzxN9Gzvk5aM3Lp7ZNycUu9134XSp7oC1mbLTa49qU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ3/MDcxOTg5NS9waG90/by9lbnRyZXByZW5l/dXIuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPXlzbExVNWtB/czJEVFhNZ3RlYTAw/aGdnQVktRTRHcU4y/NkxxLVJzcTZBQzg9", count: 73 },
];

export default function Categories({ categories = SAMPLE_CATEGORIES }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Shop by category</h2>
        <Link to="/collections" className="text-sm text-indigo-600">View all categories</Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((c) => (
          <Link
            to={`/collections/category/${encodeURIComponent(c.title.toLowerCase())}`}
            key={c.id}
            className="group block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3 text-center">
              <h3 className="text-sm font-medium text-gray-900">{c.title}</h3>
              {typeof c.count !== 'undefined' && (
                <div className="text-xs text-gray-500 mt-1">{c.count} products</div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
