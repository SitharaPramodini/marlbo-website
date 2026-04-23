import { useMemo, useState, useEffect, useRef } from "react";
import { Search, ArrowUpRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    title: "Fluke Digital Multimeter",
    brand: "Fluke",
    category: "Multimeters",
    solution: "Electrical Testing",
  },
  {
    title: "Megger Insulation Tester",
    brand: "Megger",
    category: "Power Analyzers",
    solution: "Energy Diagnostics",
  },
  {
    title: "FLIR Thermal Camera",
    brand: "FLIR",
    category: "Thermal Cameras",
    solution: "Inspection & Safety",
  },
  {
    title: "Kyoritsu Clamp Meter",
    brand: "Kyoritsu",
    category: "Clamp Meters",
    solution: "Electrical Testing",
  },
];

const CATEGORIES = [
  "All",
  "Multimeters",
  "Clamp Meters",
  "Thermal Cameras",
  "Power Analyzers",
  "PPE & Safety Gear",
];

const BRANDS = ["All", "Fluke", "Kyoritsu", "Megger", "FLIR", "Extech", "Viking"];

const SOLUTIONS = ["All", "Electrical Testing", "Energy Diagnostics", "Inspection & Safety"];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200">
      {children}
    </span>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 outline-none focus:border-sky-500/60 focus:ring-0 appearance-none cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#07122a] text-slate-200">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function ProductCard({ item, animateShine }) {
  return (
    <div className="group relative">
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-[26px] opacity-0 blur-2xl transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.35),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.25),transparent_60%)]" />

      <div
        className={`
          turbo-border
          relative overflow-hidden rounded-[22px]
          bg-[#07122a]/70 backdrop-blur
          p-5
          transition-all duration-300
          group-hover:-translate-y-1.5 group-hover:scale-[1.035]
          group-hover:shadow-[0_8px_40px_rgba(56,189,248,0.22)]
        `}
      >
        {/* Glass shine overlay — triggers once on scroll into view */}
        <div className={`glass-shine-overlay ${animateShine ? "run-shine" : ""}`} />

        {/* Wave/atmosphere background layers */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/12 via-cyan-500/10 to-indigo-500/12" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute -top-24 left-1/2 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
        </div>

        {/* Card content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <Pill>{item.brand}</Pill>
              <Pill>{item.category}</Pill>
              <Pill>{item.solution}</Pill>
            </div>
            <ArrowUpRight className="h-5 w-5 text-sky-300 opacity-0 transition group-hover:opacity-100 shrink-0" />
          </div>

          <h3 className="mt-4 text-lg md:text-xl font-bold text-white leading-snug">
            {item.title}
          </h3>

          <p className="mt-2 text-sm text-slate-200/85">
            Professional-grade tools for accuracy, reliability, and safety in real field conditions.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="https://buymarlbo.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 shadow-lg shadow-sky-600/20"
            >
              Buy on BuyMarlbo.com
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/20"
            >
              Request Quote
            </a>
          </div>
        </div>

        <style>{`
          /* ── Static glowing border — no animation, no glitch ── */
          .turbo-border { position: relative; }

          .turbo-border::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 22px;
            padding: 1px;
            background: linear-gradient(
              135deg,
              rgba(56, 189, 248, 0.55) 0%,
              rgba(56, 189, 248, 0.15) 40%,
              rgba(255, 255, 255, 0.06) 60%,
              rgba(99, 102, 241, 0.35) 100%
            );
            -webkit-mask: linear-gradient(#000 0 0) content-box,
                          linear-gradient(#000 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
            z-index: 2;
            filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.25));
          }

          .turbo-border::after {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 19px;
            border: 1px solid rgba(255, 255, 255, 0.08);
            pointer-events: none;
            z-index: 2;
          }

          /* ── Slow glass shine sweep ── */
          .glass-shine-overlay {
            position: absolute;
            inset: 0;
            z-index: 20;
            pointer-events: none;
            border-radius: 22px;
            overflow: hidden;
          }

          .glass-shine-overlay::after {
            content: "";
            position: absolute;
            top: 0;
            left: -120%;
            width: 60%;
            height: 100%;
            background: linear-gradient(
              105deg,
              transparent 20%,
              rgba(255, 255, 255, 0.06) 40%,
              rgba(255, 255, 255, 0.16) 50%,
              rgba(255, 255, 255, 0.06) 60%,
              transparent 80%
            );
            transform: skewX(-15deg);
          }

          .glass-shine-overlay.run-shine::after {
            animation: glass-sweep 2.2s ease-in-out forwards;
          }

          @keyframes glass-sweep {
            0%   { left: -120%; }
            100% { left: 140%; }
          }
        `}</style>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function SmartSearch() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [solution, setSolution] = useState("All");
  const [shineActive, setShineActive] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const sectionRef = useRef(null);
  const hasShone = useRef(false);
  const inputRef = useRef(null);

  // Trigger shine once when section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasShone.current) {
          hasShone.current = true;
          setTimeout(() => {
            setShineActive(true);
            setTimeout(() => setShineActive(false), 2400); // slightly longer than animation
          }, 200);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!inputRef.current?.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const results = useMemo(() => {
    const text = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchText = !text || p.title.toLowerCase().includes(text);
      const matchCat = category === "All" || p.category === category;
      const matchBrand = brand === "All" || p.brand === brand;
      const matchSol = solution === "All" || p.solution === solution;
      return matchText && matchCat && matchBrand && matchSol;
    }).slice(0, 6);
  }, [q, category, brand, solution]);

  const suggestions = useMemo(() => {
    const text = q.trim().toLowerCase();
    if (!text) return [];
    return PRODUCTS.filter((p) => p.title.toLowerCase().includes(text))
      .map((p) => p.title)
      .slice(0, 5);
  }, [q]);

  return (
    <section
      id="products-solutions"
      ref={sectionRef}
      className="py-14 border-t border-white/10 bg-[#020a1a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Section header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-2">
            Products & Solutions
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Find the Right Tool
          </h2>
          <p className="mt-2 text-slate-400 text-sm max-w-xl">
            Search across our full range of professional electrical testing and inspection equipment.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

          {/* Search input */}
          <div className="relative mb-4" ref={inputRef}>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-sky-500/60 focus:ring-0"
            />
            {/* Suggestions dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-full z-50 mt-1 rounded-xl border border-white/10 bg-[#07122a] shadow-xl overflow-hidden">
                {suggestions.map((s) => (
                  <li
                    key={s}
                    onMouseDown={() => {
                      setQ(s);
                      setShowSuggestions(false);
                    }}
                    className="cursor-pointer px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 transition"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Filter row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <FilterSelect
              label="Category"
              value={category}
              onChange={setCategory}
              options={CATEGORIES}
            />
            <FilterSelect
              label="Brand"
              value={brand}
              onChange={setBrand}
              options={BRANDS}
            />
            <FilterSelect
              label="Solution"
              value={solution}
              onChange={setSolution}
              options={SOLUTIONS}
            />
          </div>

          {/* Results count */}
          <p className="mb-3 text-xs text-slate-500">
            {results.length === 0
              ? "No products match your filters."
              : `Showing ${results.length} product${results.length !== 1 ? "s" : ""}`}
          </p>

          {/* Product cards grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {results.map((r) => (
              <ProductCard key={r.title} item={r} animateShine={shineActive} />
            ))}
          </div>

          {results.length === 0 && (
            <div className="py-12 text-center text-slate-500 text-sm">
              Try adjusting your filters or search term.
            </div>
          )}

          <p className="mt-4 text-xs text-slate-500">
            Note: Products shown here are sample placeholders. You can later connect real product links from buymarlbo.com.
          </p>
        </div>
      </div>
    </section>
  );
}