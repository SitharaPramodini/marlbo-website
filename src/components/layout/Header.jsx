import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, Zap } from "lucide-react";
import {Link} from "react-router-dom";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Products & Solutions", href: "#products-solutions", mega: true },
  { label: "Industries", href: "#industries" },
  { label: "Brands", href: "#brands" },
  { label: "Services", href: "#services" },
  { label: "News & Events", href: "#news-events" },
  { label: "About Us", href: "/about-us" },
];

const MEGA = {
  departments: [
    "Measuring Instruments",
    "Machinery & Tools",
    "Energy Equipment",
    "Safety Solutions",
  ],
  brands: ["Fluke", "Kyoritsu", "Megger", "FLIR", "Extech", "Viking", "Others"],
  categories: [
    "Multimeters",
    "Clamp Meters",
    "Thermal Cameras",
    "Power Analyzers",
    "PPE & Safety Gear",
    "Industrial Tools",
  ],
};

function Container({ children }) {
  return <div className="mx-auto max-w-10xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

function NavLink({ href, children }) {
  const isRoute = href.startsWith("/");

  const cls =
    "relative inline-flex items-center whitespace-nowrap px-3 py-2 text-[15px] font-medium text-white/90 hover:text-white";

  const inner = (
    <span className="relative group">
      {children}
      <span className="pointer-events-none absolute -bottom-2 left-0 h-[2px] w-0 bg-sky-400 transition-all duration-300 group-hover:w-full" />
    </span>
  );

  return isRoute ? (
    <Link to={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}


export default function Header() {
  const [openMobile, setOpenMobile] = useState(false);
  const [openMega, setOpenMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300",
        scrolled 
          ? "bg-[#020a1a]/90 border-white/15 shadow-xl shadow-black/10" 
          : "bg-[#020a1a]/70 border-white/10",
      ].join(" ")}
    >
      <Container>
        <div className="relative flex items-center justify-between py-3">
          {/* LEFT: Logo + Company Name */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/Marlbo-Logo.jpg"
                  alt="Marlbo Trading Company"
                  className="h-10 w-auto transition-all duration-300 group-hover:brightness-110"
                />
                {/* Subtle glow on logo hover */}
                <span className="pointer-events-none absolute inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_25px_rgba(56,189,248,0.3)]" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight text-white transition-colors group-hover:text-sky-300">
                  Marlbo
                </div>
                <div className="text-[11px] text-slate-300 transition-colors group-hover:text-slate-200">
                  Trading Company
                </div>
              </div>
            </a>
          </div>

          {/* CENTER: Desktop Navigation */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center">
            {NAV.map((item, idx) => (
              <div key={item.label} className="flex items-center">
                {item.mega ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenMega(true)}
                    onMouseLeave={() => setOpenMega(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMega((v) => !v)}
                      className="group relative inline-flex items-center whitespace-nowrap px-3 py-2 text-[15px] font-medium text-white/90 transition-all duration-300 hover:text-white"
                    >
                      <span className="relative inline-flex items-center gap-1">
                        {item.label}
                        <ChevronDown className={`h-4 w-4 opacity-90 transition-transform duration-300 ${openMega ? 'rotate-180' : ''}`} />
                        <span className="pointer-events-none absolute -bottom-2 left-0 h-[2px] w-0 bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-400 transition-all duration-300 group-hover:w-full" />
                        <span className="pointer-events-none absolute -bottom-2 left-0 h-[3px] w-0 bg-sky-400/60 blur-sm transition-all duration-300 group-hover:w-full" />
                      </span>
                      <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.15)]" />
                    </button>

                    {/* Mega Menu Dropdown */}
                    {openMega && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[820px]">
                        {/* Enhanced mega menu with industrial feel */}
                        <div className="rounded-2xl border border-white/15 bg-[#07122a]/98 shadow-2xl shadow-black/40 backdrop-blur-xl overflow-hidden">
                          {/* Top accent line */}
                          <div className="h-[2px] bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
                          
                          <div className="p-6">
                            <div className="grid grid-cols-3 gap-5">
                              {/* Department-wise */}
                              <div className="group/card space-y-1">
                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                                  <div className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                                  <div className="text-sm font-semibold text-white">Department-wise</div>
                                </div>
                                <ul className="space-y-2 text-sm">
                                  {MEGA.departments.map((x) => (
                                    <li key={x}>
                                      <a
                                        href="#products-solutions"
                                        className="group/link flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-all duration-200 py-1"
                                      >
                                        <span className="h-1 w-1 rounded-full bg-slate-600 group-hover/link:bg-sky-400 transition-colors" />
                                        <span className="group-hover/link:translate-x-1 transition-transform duration-200">{x}</span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Brand-wise */}
                              <div className="group/card space-y-1">
                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                                  <div className="text-sm font-semibold text-white">Brand-wise</div>
                                </div>
                                <ul className="space-y-2 text-sm">
                                  {MEGA.brands.map((x) => (
                                    <li key={x}>
                                      <a
                                        href="#brands"
                                        className="group/link flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-all duration-200 py-1"
                                      >
                                        <span className="h-1 w-1 rounded-full bg-slate-600 group-hover/link:bg-sky-400 transition-colors" />
                                        <span className="group-hover/link:translate-x-1 transition-transform duration-200">{x}</span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Category-wise */}
                              <div className="group/card space-y-1">
                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]" />
                                  <div className="text-sm font-semibold text-white">Category-wise</div>
                                </div>
                                <ul className="space-y-2 text-sm">
                                  {MEGA.categories.map((x) => (
                                    <li key={x}>
                                      <a
                                        href="#products-solutions"
                                        className="group/link flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-all duration-200 py-1"
                                      >
                                        <span className="h-1 w-1 rounded-full bg-slate-600 group-hover/link:bg-sky-400 transition-colors" />
                                        <span className="group-hover/link:translate-x-1 transition-transform duration-200">{x}</span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Store CTA */}
                            <div className="mt-5 pt-5 border-t border-white/10">
                              <div className="flex items-center justify-between rounded-xl bg-black/30 px-5 py-4 border border-white/10">
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                  <Zap className="h-4 w-4 text-sky-400" />
                                  All online purchases on{" "}
                                  <span className="font-semibold text-white">buymarlbo.com</span>
                                </div>
                                <a
                                  className="group/btn relative rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-all duration-300 shadow-lg shadow-sky-500/25"
                                  href="https://buymarlbo.com"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <span className="relative z-10">Go to Store</span>
                                  <span className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-all duration-300 group-hover/btn:opacity-100 group-hover/btn:shadow-[0_0_25px_rgba(56,189,248,0.6)]" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink href={item.href}>{item.label}</NavLink>
                )}

                {idx < NAV.length - 1 && (
                  <span className="mx-1.5 select-none text-slate-600/80">|</span>
                )}
              </div>
            ))}
          </nav>

          {/* RIGHT: Contact Button */}
          <div className="ml-auto hidden md:flex z-10">
            <Link
              to="/contact-us"
              className="group relative inline-flex items-center justify-center rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-sky-500 shadow-lg shadow-sky-600/25"
            >
              <span className="relative z-10">CONTACT US</span>
              <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.6)]" />
              <span className="pointer-events-none absolute -inset-1 rounded-xl bg-sky-400/20 blur opacity-0 transition-all duration-300 group-hover:opacity-100" />
            </Link>
          </div>

          {/* MOBILE: Menu Toggle */}
          <button
            className="ml-auto md:hidden rounded-lg p-2 text-white hover:bg-white/10 transition-colors z-10"
            onClick={() => setOpenMobile((v) => !v)}
            aria-label="Toggle menu"
            type="button"
          >
            {openMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {openMobile && (
          <nav className="md:hidden pb-4">
            <div className="grid gap-2 rounded-2xl border border-white/15 bg-[#07122a]/98 p-4 backdrop-blur-xl shadow-xl">
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-all"
                  onClick={() => setOpenMobile(false)}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 transition-all shadow-lg shadow-sky-600/25"
                onClick={() => setOpenMobile(false)}
              >
                Contact Us
              </a>

              <a
                href="https://buymarlbo.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-all border border-white/10"
                onClick={() => setOpenMobile(false)}
              >
                Go to BuyMarlbo.com →
              </a>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}