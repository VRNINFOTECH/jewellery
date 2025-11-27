// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Mobile slide-in Navbar (left drawer) with backdrop
 *
 * Props:
 * - brand: { name, logo, href }
 * - navLinks: [{ label, to, children? }]
 * - cartCount: number
 * - onSearch?: (q) => void
 * - user?: { name, avatarUrl }
 * - onSignOut?: () => void
 *
 * Notes:
 * - Requires Tailwind CSS for styling & transitions.
 *
 * Brand logo uses the uploaded file at:
 * /mnt/data/038ea050-e56b-46c5-96c6-3455b0b24f3c.png
 */

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden {...props}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconSearch(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden {...props}>
      <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
function IconCart(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden {...props}>
      <path d="M3 3h2l.9 2M7 13h10l3-7H6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="10" cy="20" r="1.5" fill="currentColor"/>
      <circle cx="18" cy="20" r="1.5" fill="currentColor"/>
    </svg>
  );
}

export default function Navbar({
  brand = {
    name: "VRN",
    href: "/",
    // uploaded image provided in this conversation (use as-is)
    logo: "",
  },
  // navLinks set to mirror the screenshot you provided
  navLinks = [
    { label: "New Arrivals", to: "/newarrivals" },
    { label: "Best Seller", to: "/bestseller" },
    { label: "Fine Silver", to: "/finesilver" },
    { label: "9KT Fine Gold", to: "/collections/9kt-fine-gold" },
    { label: "Demi-fine Jewellery", to: "/collections/demi-fine" },
    // { label: "Gifting", to: "/gifting" },
    // { label: "About Us", to: "/about" },
  ],
  cartCount = 0,
  onSearch,
  user = null,
  onSignOut,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const drawerRef = useRef(null);
  const firstFocusableRef = useRef(null);
  const searchInputRef = useRef(null);

  // lock body scroll when drawer open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  // keyboard handling: ESC to close, ctrl/cmd+k to focus search
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // focus first focusable element when opening drawer
  useEffect(() => {
    if (drawerOpen) {
      // small timeout to wait for animation -> then focus
      const id = setTimeout(() => {
        firstFocusableRef.current?.focus();
      }, 200);
      return () => clearTimeout(id);
    }
  }, [drawerOpen]);

  function submitSearch(e) {
    e?.preventDefault();
    if (onSearch) onSearch(query.trim());
    // If mobile drawer open, close it after search
    setDrawerOpen(false);
  }

  return (
    <>
      {/* NOTE: header height increased to h-24 (approx 96px). Adjust to h-20 or h-28 if you want larger/smaller */}
      <nav className="w-full bg-white border-b border-gray-200" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Increased height here: h-24 */}
          <div className="flex items-center justify-between h-24">
            {/* Left: hamburger + brand */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                aria-label="Open menu"
                aria-expanded={drawerOpen}
              >
                <IconMenu />
              </button>

              <Link to={brand.href || "/"} className="flex items-center gap-3">
                {brand.logo ? (
                  // slightly larger logo to fit the taller header
                  <img src={brand.logo} alt={`${brand.name} logo`} className="h-10 w-auto object-contain" />
                ) : (
                  <div className="h-10 w-10 rounded-md bg-indigo-600 text-white flex items-center justify-center font-semibold">{brand.name[0]}</div>
                )}
                <span className="hidden sm:block text-2xl font-semibold tracking-widest">{brand.name}</span>
              </Link>

              {/* Desktop nav (kept smaller visual weight here; primary menu is below) */}
              <div className="hidden lg:flex lg:items-center lg:ml-6 space-x-2">
                {/* show only a couple here if desired; main nav is below centered */}
                {/* Keep empty — we show full nav as centered row below for precise layout */}
              </div>
            </div>

            {/* Center: search (made taller and wider) */}
            <div className="flex-1 px-4">
              <form onSubmit={submitSearch} className="max-w-2xl mx-auto">
                <label htmlFor="site-search" className="sr-only">Search products</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <IconSearch className="text-gray-400" />
                  </div>
                  <input
                    id="site-search"
                    ref={searchInputRef}
                    type="search"
                    placeholder="Search Gifts for your dearest..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    // when header is taller, enlarge input height
                    className="w-full hidden sm:block bg-gray-50 border border-gray-200 rounded-full py-3 pl-12 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-300"
                  />
                </div>
              </form>
            </div>

            {/* Right: wishlist, account, cart */}
            <div className="flex items-center gap-4">
              <Link to="/wishlist" className="hidden sm:inline-flex items-center p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Wishlist">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden>
                  <path d="M20.8 6.6a4.6 4.6 0 00-7.2-0L12 8l-1.6-1.4a4.6 4.6 0 10-6.4 6.6L12 21l7.6-7.8a4.6 4.6 0 00.2-6.6z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>

              <div className="relative">
                {/* ACCOUNT: if user exists -> route to /account, else -> /login */}
                <Link
                  to={user ? "/account" : "/login"}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label={user ? "Go to account" : "Sign in"}
                >
                  {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.6"/>
                    </svg>
                  )}
                  <span className="hidden sm:block text-sm">{user ? user.name.split(" ")[0] : "Account"}</span>
                </Link>
              </div>

              <Link to="/cart" className="relative inline-flex items-center p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="View cart">
                <IconCart />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold leading-none text-white bg-red-600 rounded-full">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* CENTERED NAV LINKS ROW (below primary header area) */}
          <div className="hidden sm:block border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-center h-12">
                <nav className="flex gap-6 text-sm" aria-label="Primary">
                  {navLinks.map((item) => (
                    <Link key={item.label} to={item.to} className="px-2 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>

        </div>
      </nav>

      {/* BACKDROP */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      {/* SLIDE-IN DRAWER (LEFT) */}
      <aside
        ref={drawerRef}
        className={`fixed top-0 left-0 z-50 h-full w-80 max-w-full bg-white shadow-xl transform transition-transform duration-300 ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            {brand.logo ? (
              <img src={brand.logo} alt={`${brand.name} logo`} className="h-8 w-auto" />
            ) : (
              <div className="h-8 w-8 rounded-md bg-indigo-600 text-white flex items-center justify-center font-semibold">{brand.name[0]}</div>
            )}
            <span className="font-semibold">{brand.name}</span>
          </div>
          <button
            ref={firstFocusableRef}
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close menu"
          >
            <IconClose />
          </button>
        </div>

        <div className="px-4 py-4">
          <form onSubmit={submitSearch} className="mb-4">
            <label htmlFor="drawer-search" className="sr-only">Search</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconSearch />
              </div>
              <input
                id="drawer-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-gray-50 border border-gray-200 rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </form>

          <nav className="space-y-1" aria-label="Mobile main">
            {navLinks.map((item) => (
              <MobileNavRow key={item.label} item={item} onNavigate={() => setDrawerOpen(false)} />
            ))}
          </nav>

          <div className="mt-6 border-t border-gray-100 pt-4">
            {!user ? (
              <div className="space-y-2">
                <Link to="/login" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50">Sign in</Link>
                <Link to="/signup" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50">Create account</Link>
              </div>
            ) : (
              <div className="space-y-1">
                <Link to="/account" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm hover:bg-gray-50">My account</Link>
                <Link to="/account/orders" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm hover:bg-gray-50">Orders</Link>
                <button onClick={() => { onSignOut?.(); setDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-gray-50">Sign out</button>
              </div>
            )}

            <div className="mt-4">
              <Link to="/cart" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm hover:bg-gray-50">Cart ({cartCount})</Link>
              <Link to="/wishlist" onClick={() => setDrawerOpen(false)} className="block px-3 py-2 rounded-md text-sm hover:bg-gray-50">Wishlist</Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* Helper: mobile nav row with optional children */
function MobileNavRow({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  if (!item.children) {
    return (
      <Link to={item.to} onClick={onNavigate} className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-50">
        {item.label}
      </Link>
    );
  }
  return (
    <div>
      <button
        onClick={() => setOpen(s => !s)}
        className="w-full flex items-center justify-between px-3 py-2 text-base font-medium"
        aria-expanded={open}
      >
        <span>{item.label}</span>
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden className={`transform transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && (
        <div className="pl-4">
          {item.children.map((c) => (
            <Link key={c.label} to={c.to} onClick={onNavigate} className="block px-3 py-2 text-sm">
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
