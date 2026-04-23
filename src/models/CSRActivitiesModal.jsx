// CSRActivities.jsx
import { useMemo, useState } from "react";
import {
  HeartHandshake,
  Leaf,
  GraduationCap,
  Droplets,
  Users,
  Sparkles,
  Calendar,
  MapPin,
  ArrowRight,
  X,
} from "lucide-react";

/**
 * ✅ LOCAL IMAGES (5 total)
 * 1) Hero image
 * 2-5) Card/Modal images (re-used across activities)
 * Adjust paths based on your folder structure.
 */
import csrHero from "../assets/csr/hero.jpg";
import csr1 from "../assets/csr/csr-1.jpg";
import csr2 from "../assets/csr/csr-2.jpg";
import csr3 from "../assets/csr/csr-3.jpg";
import csr4 from "../assets/csr/csr-4.jpg";

// ✅ MOCK MODEL (replace later with API data)
const CSR_ACTIVITIES = [
  {
    id: "csr-001",
    title: "School Supplies Donation Drive",
    category: "Education",
    icon: "GraduationCap",
    date: "2025-11-18",
    location: "Colombo, Sri Lanka",
    impact: {
      primary: "350+ students supported",
      stats: ["350 school packs", "12 schools", "100% community-funded"],
    },
    short:
      "Provided essential stationery and learning materials to under-resourced schools.",
    story:
      "Marlbo partnered with local communities to deliver school packs including stationery, books, and learning aids. The program focused on improving attendance and learning readiness.",
    images: [csr1, csr2],
    tags: ["Back to school", "Community", "Donations"],
    ctaLabel: "Download Report",
    ctaHref: "#",
  },
  {
    id: "csr-002",
    title: "Coastal Clean-up & Recycling Awareness",
    category: "Environment",
    icon: "Leaf",
    date: "2025-09-07",
    location: "Mount Lavinia, Sri Lanka",
    impact: {
      primary: "1.2 tons waste collected",
      stats: ["120 volunteers", "1.2 tons", "Recycling bins installed"],
    },
    short:
      "Organized a beach clean-up and launched recycling awareness sessions for youth.",
    story:
      "Volunteers collected plastic and mixed waste and conducted awareness sessions on sorting and recycling. Reusable gloves and bags were used to reduce single-use plastics during the event.",
    images: [csr2, csr3],
    tags: ["Cleanup", "Recycling", "Volunteer"],
    ctaLabel: "View Photos",
    ctaHref: "#",
  },
  {
    id: "csr-003",
    title: "Safe Drinking Water Support",
    category: "Health",
    icon: "Droplets",
    date: "2025-08-12",
    location: "Kurunegala, Sri Lanka",
    impact: {
      primary: "2 filtration units installed",
      stats: ["2 water units", "600 households reached", "Maintenance training"],
    },
    short:
      "Installed water filtration units and trained community members on maintenance.",
    story:
      "The project focused on long-term access to safe water. Local community leaders were trained to maintain and monitor filtration units to ensure sustainability.",
    images: [csr3, csr4],
    tags: ["Water", "Sustainability", "Community"],
    ctaLabel: "Learn More",
    ctaHref: "#",
  },
  {
    id: "csr-004",
    title: "Community Skills Workshop",
    category: "Community",
    icon: "Users",
    date: "2025-06-22",
    location: "Colombo, Sri Lanka",
    impact: {
      primary: "90+ participants trained",
      stats: ["90 participants", "4 sessions", "CV + interview guidance"],
    },
    short:
      "Career readiness sessions: basic digital skills, CV writing, and interview practice.",
    story:
      "Workshops aimed to empower job seekers with practical skills. Sessions included digital literacy, CV building, interview tips, and basic workplace communication.",
    images: [csr4, csr1],
    tags: ["Skills", "Jobs", "Training"],
    ctaLabel: "Get Involved",
    ctaHref: "#",
  },
];

// Map icon names to Lucide components
const ICONS = {
  GraduationCap,
  Leaf,
  Droplets,
  Users,
  HeartHandshake,
};

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

/** ✅ CSR Activity Card (uses model data) */
function CSRCard({ item, onOpen }) {
  const Icon = ICONS[item.icon] ?? HeartHandshake;

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="
        group relative w-full overflow-hidden rounded-3xl text-left
        border border-white/10 bg-gradient-to-br from-white/8 via-sky-500/10 to-blue-700/10
        p-5 backdrop-blur transition-all duration-300
        hover:border-sky-400/35 hover:shadow-[0_0_55px_rgba(56,189,248,0.18)]
        focus:outline-none focus:ring-2 focus:ring-sky-400/30
      "
    >
      {/* glow wash */}
      <div className="pointer-events-none absolute -inset-16 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-sky-500/15" />

      {/* gradient top line */}
      <div className="pointer-events-none absolute left-6 right-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

      {/* Header */}
      <div className="relative flex items-start gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-500/12 ring-1 ring-white/10">
          <Icon className="h-5 w-5 text-sky-200" />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-sky-200/90">
            {item.category.toUpperCase()}
          </p>
          <h3 className="mt-1 line-clamp-2 text-lg font-extrabold text-white">
            <span className="bg-gradient-to-r from-white via-sky-200 to-blue-200 bg-clip-text text-transparent">
              {item.title}
            </span>
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/65">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-4 w-4 text-sky-200/80" />
              {new Date(item.date).toLocaleDateString()}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-sky-200/80" />
              {item.location}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <p className="relative mt-4 line-clamp-3 text-sm text-white/75">
        {item.short}
      </p>

      {/* Impact */}
      <div className="relative mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
        <p className="text-xs font-bold text-white/70">Impact</p>
        <p className="mt-1 text-sm font-semibold text-white/90">
          {item.impact.primary}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.impact.stats.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative mt-5 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {item.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-200/80 ring-1 ring-white/10"
            >
              {t}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-bold text-sky-200 transition group-hover:translate-x-0.5">
          View <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}

/** ✅ Modal for details */
function CSRModal({ item, onClose }) {
  if (!item) return null;

  const headerImg = item.images?.[0] || csrHero;

  return (
    <div className="fixed inset-0 z-60 grid place-items-center px-2">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="
          relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl
          border border-white/12 bg-[#070b1c]/80
          shadow-[0_0_70px_rgba(56,189,248,0.18)]
        "
        role="dialog"
        aria-modal="true"
      >
        {/* Edge glow */}
        <div className="pointer-events-none absolute -inset-[2px] rounded-3xl opacity-70">
          <div
            className="
              absolute inset-0 rounded-3xl
              bg-[conic-gradient(from_180deg,rgba(56,189,248,0.0),rgba(56,189,248,0.55),rgba(37,99,235,0.0),rgba(99,102,241,0.35),rgba(56,189,248,0.0))]
              blur-[2px]
            "
          />
        </div>

        <div className="relative flex flex-col max-h-[85vh]">
          {/* Header image */}
          <div className="relative h-52 sm:h-64">
            <img
              src={headerImg}
              alt={item.title}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b1c] via-black/20 to-black/10" />
            <button
              type="button"
              onClick={onClose}
              className="
                absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl
                border border-white/15 bg-black/35 text-white/80
                hover:bg-black/50 hover:text-white
              "
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute bottom-4 left-5 right-5">
              <p className="text-xs font-bold tracking-wide text-sky-200/90">
                {item.category.toUpperCase()}
              </p>
              <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
                <span className="bg-gradient-to-r from-white via-sky-200 to-blue-200 bg-clip-text text-transparent">
                  {item.title}
                </span>
              </h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 overflow-y-auto">
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/65">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4 text-sky-200/80" />
                {new Date(item.date).toLocaleDateString()}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4 text-sky-200/80" />
                {item.location}
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-bold text-white/70">Impact</p>
                <p className="mt-1 text-sm font-semibold text-white/90">
                  {item.impact.primary}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-white/75">
                  {item.impact.stats.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-4 w-4 text-sky-200/80" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-bold text-white/70">Story</p>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {item.story}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-200/80 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Small gallery (optional) */}
            {item.images?.length > 1 && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {item.images.slice(0, 2).map((src, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                  >
                    <img
                      src={src}
                      alt={`${item.title} ${idx + 1}`}
                      className="h-32 w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="mt-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <a
                href={item.ctaHref}
                className="
                  inline-flex items-center justify-center gap-2 rounded-xl
                  bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-600
                  px-4 py-2.5 text-sm font-bold text-white
                  shadow-[0_10px_35px_rgba(37,99,235,0.25)]
                  hover:opacity-95 transition
                "
              >
                {item.ctaLabel} <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="
                  inline-flex items-center justify-center rounded-xl
                  border border-white/12 bg-white/5 px-4 py-2.5
                  text-sm font-semibold text-white/80 hover:bg-white/10
                "
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CSRActivities() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [openItem, setOpenItem] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(CSR_ACTIVITIES.map((x) => x.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CSR_ACTIVITIES.filter((x) => {
      const matchCat = activeCategory === "All" || x.category === activeCategory;
      const matchQ =
        !q ||
        x.title.toLowerCase().includes(q) ||
        x.short.toLowerCase().includes(q) ||
        x.location.toLowerCase().includes(q) ||
        (x.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [activeCategory, query]);

  return (
    <main className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* ✅ Hero background image */}
        <div className="absolute inset-0">
          <img
            src={csrHero}
            alt="CSR hero"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
          {/* overlays for readability + style */}
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-500/25 via-blue-600/15 to-[#050a1a]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(0,0,0,0.65)_60%,rgba(0,0,0,0.92)_100%)]" />
        </div>

        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />

        {/* ✅ Wider container */}
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <p className="text-sky-300 font-semibold">CSR</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold">
            <span className="bg-gradient-to-r from-white via-sky-200 to-blue-200 bg-clip-text text-transparent">
              Corporate Social Responsibility
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-white/70">
            A collection of Marlbo’s community, environment, education, and
            health initiatives — built with impact, sustainability, and care.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur">
            <HeartHandshake className="h-4 w-4 text-sky-200" />
            <span>Browse activities, view impact, and download reports</span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:py-12">
        {/* Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search CSR activities (title, location, tags...)"
              className="
                w-full rounded-2xl border border-white/10 bg-black/25
                px-4 py-3 text-sm text-white placeholder:text-white/35
                outline-none focus:border-sky-400/45
                focus:shadow-[0_0_25px_rgba(56,189,248,0.14)]
              "
            />
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = c === activeCategory;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  className={classNames(
                    "rounded-full px-4 py-2 text-xs font-bold transition",
                    "border border-white/10 bg-white/5 text-white/75 hover:bg-white/10",
                    active &&
                      "border-sky-400/35 bg-sky-500/10 text-sky-200 shadow-[0_0_25px_rgba(56,189,248,0.16)]"
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <CSRCard key={item.id} item={item} onOpen={setOpenItem} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <p className="text-white/80 font-semibold">No results found</p>
            <p className="mt-2 text-sm text-white/60">
              Try another keyword or choose a different category.
            </p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-white/6 via-sky-500/8 to-blue-700/10 p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wide text-sky-200/90">
                PARTNER WITH US
              </p>
              <h2 className="mt-2 text-xl md:text-2xl font-extrabold text-white">
                Want to collaborate on a CSR initiative?
              </h2>
              <p className="mt-2 text-sm text-white/70 max-w-2xl">
                We welcome NGOs, schools, and community leaders to propose
                sustainable, measurable programs.
              </p>
            </div>

            <a
              href="/contact"
              className="
                inline-flex items-center justify-center gap-2 rounded-xl
                bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-600
                px-5 py-3 text-sm font-bold text-white
                shadow-[0_10px_35px_rgba(37,99,235,0.25)]
                hover:opacity-95 transition
              "
            >
              Contact Marlbo <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Modal */}
      <CSRModal item={openItem} onClose={() => setOpenItem(null)} />
    </main>
  );
}
